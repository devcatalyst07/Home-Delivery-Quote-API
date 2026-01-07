import storage from '../config/storage';
import { Shipment } from '../types';

export async function getAllShipments(): Promise<Shipment[]> {
  const shipments = await storage.getItem('shipments');
  return shipments || [];
}

export async function saveShipment(shipment: Shipment): Promise<void> {
  const shipments = await getAllShipments();
  shipments.push(shipment);
  await storage.setItem('shipments', shipments);
}