declare module 'node-persist' {
  interface InitOptions {
    dir?: string;
    stringify?: (obj: any) => string;
    parse?: (str: string) => any;
    encoding?: string;
    logging?: boolean;
    ttl?: boolean | number;
    expiredInterval?: number;
    forgiveParseErrors?: boolean;
  }

  interface LocalStorage {
    init(options?: InitOptions): Promise<void>;
    getItem(key: string): Promise<any>;
    setItem(key: string, value: any): Promise<void>;
    removeItem(key: string): Promise<void>;
    clear(): Promise<void>;
    values(): Promise<any[]>;
    keys(): Promise<string[]>;
    length(): Promise<number>;
  }

  const storage: LocalStorage;
  export default storage;
}