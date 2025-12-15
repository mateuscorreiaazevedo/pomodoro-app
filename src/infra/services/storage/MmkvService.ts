import { createMMKV, type MMKV } from 'react-native-mmkv';
import type { StorageInterface } from './StorageInterface';

export class MmkvService implements StorageInterface {
  private storage: MMKV;

  constructor(userId?: string) {
    this.storage = createMMKV({
      id: userId ? `storage_${userId}` : 'storage_pomotimer',
    });
  }

  setItem<T = string>(key: string, value: T): void {
    this.storage.set(key, JSON.stringify(value));
  }

  getItem<T = unknown>(key: string): T | null {
    const item = this.storage.getString(key);
    if (!item) {
      return null;
    }
    return JSON.parse(item) as T;
  }

  removeItem(key: string): void {
    this.storage.remove(key);
  }
}
