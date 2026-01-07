import { Request, Response } from 'express';
import { Quote } from '../types';
import {
  getAllQuotes,
  saveQuote,
  getQuoteById,
  updateQuote,
  deleteQuoteById
} from '../services/quoteService';
import { sendADFEmail } from '../services/emailService';
import {
  getCoordinatesFromZip,
  calculateDistance,
  calculateRate,
  calculateETA
} from '../utils/calculations';

export async function createQuote(req: Request, res: Response): Promise<Response> {
  try {
    const {
      firstName,
      lastName,
      email,
      contactNumber,
      vehicleId,
      vehicleName,
      vehicleImage,
      fromZip,
      toZip,
      fromAddress,
      toAddress,
      units,
      enclosedTrailer = false,
      inoperable = false
    } = req.body;

    console.log('Creating quote for:', firstName, lastName);

    if (!firstName || !lastName) {
      return res.status(400).json({
        success: false,
        message: 'First Name and Last Name are required',
        data: null
      });
    }

    if (!email || !contactNumber) {
      return res.status(400).json({
        success: false,
        message: 'Email and Contact Number are required',
        data: null
      });
    }

    if (!fromZip || !toZip || !fromAddress || !toAddress) {
      return res.status(400).json({
        success: false,
        message: 'All shipping fields are required',
        data: null
      });
    }

    const zipRegex = /^\d{5}$/;
    if (!zipRegex.test(fromZip)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid origin ZIP code',
        data: null
      });
    }

    if (!zipRegex.test(toZip)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid destination ZIP code',
        data: null
      });
    }

    if (!units || units < 1 || units > 5) {
      return res.status(400).json({
        success: false,
        message: 'Units must be between 1 and 5',
        data: null
      });
    }

    const fromCoords = await getCoordinatesFromZip(fromZip);
    if (!fromCoords) {
      return res.status(400).json({
        success: false,
        message: 'Invalid origin ZIP code. Unable to find coordinates.',
        data: null
      });
    }

    const toCoords = await getCoordinatesFromZip(toZip);
    if (!toCoords) {
      return res.status(400).json({
        success: false,
        message: 'Invalid destination ZIP code. Unable to find coordinates.',
        data: null
      });
    }

    const miles = calculateDistance(
      fromCoords.lat,
      fromCoords.lon,
      toCoords.lat,
      toCoords.lon
    );
    const rate = calculateRate(miles, units, enclosedTrailer);
    const eta = calculateETA(miles);

    const quote: Quote = {
      id: Date.now().toString(),
      firstName,
      lastName,
      email,
      contactNumber,
      vehicleId,
      vehicleName,
      vehicleImage,
      fromZip,
      toZip,
      fromAddress,
      toAddress,
      units,
      enclosedTrailer,
      inoperable,
      miles,
      rate,
      eta,
      etaDays: eta.max,
      status: 'pending',
      date: new Date().toLocaleDateString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    await saveQuote(quote);
    console.log('Quote saved successfully:', quote.id);

    try {
      await sendADFEmail(quote, 'quote');
    } catch (emailError) {
      console.error('Email sending failed, but quote was saved:', emailError);
    }

    return res.status(201).json({
      success: true,
      message: 'Quote generated successfully',
      data: quote
    });

  } catch (error: any) {
    console.error('Error creating quote:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Internal server error',
      data: null
    });
  }
}

export async function getQuotes(req: Request, res: Response): Promise<Response> {
  try {
    const quotes = await getAllQuotes();
    console.log(`Fetching ${quotes.length} quotes`);

    return res.json({
      success: true,
      data: quotes
    });
  } catch (error: any) {
    console.error('Error fetching quotes:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch quotes',
      data: null
    });
  }
}

export async function getQuote(req: Request, res: Response): Promise<Response> {
  try {
    const { id } = req.params;
    const quote = await getQuoteById(id);

    if (!quote) {
      return res.status(404).json({
        success: false,
        message: 'Quote not found',
        data: null
      });
    }

    return res.json({
      success: true,
      data: quote
    });
  } catch (error: any) {
    console.error('Error fetching quote:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch quote',
      data: null
    });
  }
}

export async function updateQuoteStatus(
  req: Request,
  res: Response
): Promise<Response> {
  try {
    const { id } = req.params;
    const { status } = req.body;

    console.log(`Updating quote ${id} status to: ${status}`);

    const validStatuses = ['pending', 'accepted', 'rejected', 'booked'];
    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status',
        data: null
      });
    }

    const updatedQuote = await updateQuote(id, { status });

    if (!updatedQuote) {
      return res.status(404).json({
        success: false,
        message: 'Quote not found',
        data: null
      });
    }

    console.log('Quote updated successfully');

    return res.json({
      success: true,
      message: 'Quote updated successfully',
      data: updatedQuote
    });
  } catch (error: any) {
    console.error('Error updating quote:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to update quote',
      data: null
    });
  }
}

export async function deleteQuote(req: Request, res: Response): Promise<Response> {
  try {
    const { id } = req.params;
    const deleted = await deleteQuoteById(id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Quote not found',
        data: null
      });
    }

    return res.json({
      success: true,
      message: 'Quote deleted successfully',
      data: null
    });
  } catch (error: any) {
    console.error('Error deleting quote:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to delete quote',
      data: null
    });
  }
}