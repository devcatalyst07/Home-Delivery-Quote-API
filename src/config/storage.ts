import storage from 'node-persist';

let storageInitialized = false;

export async function initStorage(): Promise<void> {
  if (!storageInitialized) {
    await storage.init({
      dir: './data',
      stringify: JSON.stringify,
      parse: JSON.parse,
      encoding: 'utf8',
      logging: false,
      ttl: false,
      expiredInterval: 2 * 60 * 1000,
      forgiveParseErrors: false
    });
    storageInitialized = true;
    console.log('Storage initialized');
  }
}

export default storage;