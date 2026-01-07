export interface ETARange {
  min: number;
  max: number;
}

export interface Quote {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  contactNumber: string;
  vehicleId?: string;
  vehicleName?: string;
  vehicleImage?: string;
  fromZip: string;
  toZip: string;
  fromAddress: string;
  toAddress: string;
  units: number;
  enclosedTrailer: boolean;
  inoperable: boolean;
  miles: number;
  rate: number;
  eta: ETARange;
  etaDays: number;
  status: string;
  date: string;
  createdAt: string;
  updatedAt: string;
}

export interface Shipment {
  id: string;
  quoteId: string;
  status: string;
  origin: string;
  destination: string;
  pickedUp: string;
  scheduledPickup: string;
  scheduledDelivery: string;
  delivered: string;
  createdAt: string;
  updatedAt: string;
}

export interface Coordinates {
  lat: number;
  lon: number;
}