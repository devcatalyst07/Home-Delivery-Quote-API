import nodemailer from 'nodemailer';
import { SMTP_CONFIG, EMAIL_CONFIG } from '../config/environment';
import { Quote } from '../types';
import { generateADFXML } from '../utils/adfGenerator';

const transporter = nodemailer.createTransport(SMTP_CONFIG);

export async function sendADFEmail(
  quote: Quote,
  type: 'quote' | 'shipment'
): Promise<void> {
  try {
    const adfXML = generateADFXML(quote, type);
    
    const mailOptions = {
      from: EMAIL_CONFIG.from,
      to: EMAIL_CONFIG.to,
      subject: `[ADF] New ${type === 'quote' ? 'Quote Request' : 'Shipment'} - ${quote.firstName} ${quote.lastName}`,
      text: `New ${type} submission received. See attached ADF/XML file.`,
      html: `
        <h2>New ${type === 'quote' ? 'Quote Request' : 'Shipment Booking'}</h2>
        <p><strong>Customer:</strong> ${quote.firstName} ${quote.lastName}</p>
        <p><strong>Email:</strong> ${quote.email}</p>
        <p><strong>Phone:</strong> ${quote.contactNumber}</p>
        <p><strong>Route:</strong> ${quote.fromAddress} → ${quote.toAddress}</p>
        <p><strong>Distance:</strong> ${quote.miles} miles</p>
        <p><strong>Rate:</strong> $${quote.rate}</p>
        <p><strong>ETA:</strong> ${quote.eta.min}-${quote.eta.max} days</p>
        <hr>
        <p>ADF/XML data is attached to this email.</p>
      `,
      attachments: [
        {
          filename: `${type}-${quote.id}.xml`,
          content: adfXML,
          contentType: 'application/xml'
        }
      ]
    };

    await transporter.sendMail(mailOptions);
    console.log(`ADF email sent successfully for ${type} ${quote.id}`);
  } catch (error) {
    console.error('Error sending ADF email:', error);
    throw error;
  }
}