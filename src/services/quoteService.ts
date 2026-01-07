import storage from '../config/storage';
import { Quote } from '../types';

export async function getAllQuotes(): Promise<Quote[]> {
  const quotes = await storage.getItem('quotes');
  return quotes || [];
}

export async function saveQuote(quote: Quote): Promise<void> {
  const quotes = await getAllQuotes();
  quotes.push(quote);
  await storage.setItem('quotes', quotes);
}

export async function getQuoteById(id: string): Promise<Quote | null> {
  const quotes = await getAllQuotes();
  return quotes.find(q => q.id === id) || null;
}

export async function updateQuote(
  id: string,
  updates: Partial<Quote>
): Promise<Quote | null> {
  const quotes = await getAllQuotes();
  const index = quotes.findIndex(q => q.id === id);
  
  if (index === -1) return null;
  
  quotes[index] = {
    ...quotes[index],
    ...updates,
    updatedAt: new Date().toISOString()
  };
  
  await storage.setItem('quotes', quotes);
  return quotes[index];
}

export async function deleteQuoteById(id: string): Promise<boolean> {
  const quotes = await getAllQuotes();
  const filteredQuotes = quotes.filter(q => q.id !== id);
  
  if (filteredQuotes.length === quotes.length) return false;
  
  await storage.setItem('quotes', filteredQuotes);
  return true;
}