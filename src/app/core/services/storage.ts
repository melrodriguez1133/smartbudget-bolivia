import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

@Injectable({
  providedIn: 'root',
})
export class StorageService {
  async setItem<T>(key: string, value: T): Promise<void> {
    await Preferences.set({
      key,
      value: JSON.stringify(value),
    });
  }

  async getItem<T>(key: string): Promise<T | null> {
    const { value } = await Preferences.get({ key });

    if (!value) {
      return null;
    }

    try {
      return JSON.parse(value) as T;
    } catch {
      return null;
    }
  }

  async removeItem(key: string): Promise<void> {
    await Preferences.remove({ key });
  }

  async clear(): Promise<void> {
    await Preferences.clear();
  }

  async exists(key: string): Promise<boolean> {
    const { value } = await Preferences.get({ key });
    return value !== null;
  }

  async getKeys(): Promise<string[]> {
    const { keys } = await Preferences.keys();
    return keys;
  }

  async appendItem<T>(key: string, item: T): Promise<void> {
    const items = (await this.getItem<T[]>(key)) ?? [];
    items.push(item);
    await this.setItem(key, items);
  }

  async updateItem<T extends { id: string }>(
    key: string,
    item: T
  ): Promise<void> {
    const items = (await this.getItem<T[]>(key)) ?? [];

    const updatedItems = items.map((current) =>
      current.id === item.id ? item : current
    );

    await this.setItem(key, updatedItems);
  }

  async deleteItemById<T extends { id: string }>(
    key: string,
    id: string
  ): Promise<void> {
    const items = (await this.getItem<T[]>(key)) ?? [];

    const filteredItems = items.filter((item) => item.id !== id);

    await this.setItem(key, filteredItems);
  }

  async findById<T extends { id: string }>(
    key: string,
    id: string
  ): Promise<T | null> {
    const items = (await this.getItem<T[]>(key)) ?? [];

    return items.find((item) => item.id === id) ?? null;
  }
}