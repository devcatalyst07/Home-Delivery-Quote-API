import { ETARange, Coordinates } from '../types';

export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 3959;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  
  return Math.round(distance);
}

export function calculateRate(
  miles: number,
  units: number,
  enclosedTrailer: boolean
): number {
  let rate = miles * 1.50 * units;
  
  if (enclosedTrailer) {
    rate += 15;
  }
  
  return parseFloat(rate.toFixed(2));
}

export function calculateETA(miles: number): ETARange {
  let minDays = 4;
  let maxDays = 7;
  
  if (miles > 500) {
    const additionalDays = Math.ceil((miles - 500) / 500);
    minDays += additionalDays;
    maxDays += additionalDays;
  }
  
  return { min: minDays, max: maxDays };
}

export async function getCoordinatesFromZip(
  zipCode: string
): Promise<Coordinates | null> {
  try {
    const response = await fetch(`https://api.zippopotam.us/us/${zipCode}`);
    if (!response.ok) return null;
    
    const data: any = await response.json();
    if (data.places && data.places.length > 0) {
      return {
        lat: parseFloat(data.places[0].latitude),
        lon: parseFloat(data.places[0].longitude)
      };
    }
    return null;
  } catch (error) {
    console.error('Error fetching ZIP coordinates:', error);
    return null;
  }
}