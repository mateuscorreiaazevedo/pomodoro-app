export abstract class StorageInterface {
  abstract setItem<T = string>(key: string, value: T): void | Promise<void>;
  abstract getItem<T>(key: string): (T | null) | Promise<T | null>;
  abstract removeItem(key: string): void | Promise<void>;
}
