import { Quote } from '../types';

export function generateADFXML(
  quote: Quote,
  type: 'quote' | 'shipment'
): string {
  const timestamp = new Date().toISOString();
  
  return `<?xml version="1.0" encoding="UTF-8"?>
<adf>
  <prospect status="new">
    <requestdate>${timestamp}</requestdate>
    <vehicle interest="buy">
      <year></year>
      <make></make>
      <model>${quote.vehicleName || 'Vehicle Transport'}</model>
      <vin></vin>
    </vehicle>
    <customer>
      <contact>
        <name part="first">${quote.firstName}</name>
        <name part="last">${quote.lastName}</name>
        <email>${quote.email}</email>
        <phone type="voice" time="day">${quote.contactNumber}</phone>
      </contact>
      <comments>
        Type: ${type === 'quote' ? 'Quote Request' : 'Shipment Booking'}
        
        Vehicle Information:
        - Vehicle: ${quote.vehicleName || 'N/A'}
        - Units: ${quote.units}
        - Enclosed Trailer: ${quote.enclosedTrailer ? 'Yes' : 'No'}
        - Inoperable: ${quote.inoperable ? 'Yes' : 'No'}
        
        Shipping Details:
        - From: ${quote.fromAddress} (${quote.fromZip})
        - To: ${quote.toAddress} (${quote.toZip})
        - Distance: ${quote.miles} miles
        - Rate: $${quote.rate}
        - ETA: ${quote.eta.min}-${quote.eta.max} days
        
        Quote ID: ${quote.id}
        Status: ${quote.status}
        Date: ${quote.date}
      </comments>
    </customer>
    <vendor>
      <vendorname>Action Auto Transport</vendorname>
      <contact>
        <name>Transport System</name>
      </contact>
    </vendor>
  </prospect>
</adf>`;
}