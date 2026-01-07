import { Request, Response } from 'express';
import { Shipment } from '../types';
import { getQuoteById, updateQuote } from '../services/quoteService';
import {
  getAllShipments,
  saveShipment
} from '../services/shipmentService';
import { sendADFEmail } from '../services/emailService';

export async function createShipment(
  req: Request,
  res: Response
): Promise<Response> {
  try {
    const { quoteId } = req.body;

    if (!quoteId) {
      return res.status(400).json({
        success: false,
        message: 'Quote ID is required',
        data: null
      });
    }

    const quote = await getQuoteById(quoteId);

    if (!quote) {
      return res.status(404).json({
        success: false,
        message: 'Quote not found',
        data: null
      });
    }

    const shipment: Shipment = {
      id: Date.now().toString(),
      quoteId,
      status: 'pending',
      origin: quote.fromAddress,
      destination: quote.toAddress,
      pickedUp: 'N/A',
      scheduledPickup: 'N/A',
      scheduledDelivery: 'N/A',
      delivered: 'N/A',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    await saveShipment(shipment);
    await updateQuote(quoteId, { status: 'booked' });

    try {
      await sendADFEmail(quote, 'shipment');
    } catch (emailError) {
      console.error('Email sending failed, but shipment was created:', emailError);
    }

    return res.status(201).json({
      success: true,
      message: 'Shipment created successfully',
      data: shipment
    });
  } catch (error: any) {
    console.error('Error creating shipment:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to create shipment',
      data: null
    });
  }
}

export async function getShipments(
  req: Request,
  res: Response
): Promise<Response> {
  try {
    const shipments = await getAllShipments();

    return res.json({
      success: true,
      data: shipments
    });
  } catch (error: any) {
    console.error('Error fetching shipments:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch shipments',
      data: null
    });
  }
}