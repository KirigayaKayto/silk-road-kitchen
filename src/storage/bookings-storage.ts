import AsyncStorage from '@react-native-async-storage/async-storage';

import { Booking } from '@/models/booking';

// The guest's bookings are saved on the phone as JSON under one key.
const KEY = 'silk-road-kitchen/bookings';

export async function loadBookings(): Promise<Booking[]> {
  try {
    const json = await AsyncStorage.getItem(KEY);
    return json ? (JSON.parse(json) as Booking[]) : [];
  } catch (error) {
    console.warn('Could not load the bookings', error);
    return [];
  }
}

export async function saveBookings(bookings: Booking[]): Promise<void> {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(bookings));
  } catch (error) {
    console.warn('Could not save the bookings', error);
  }
}
