
'use client';

import React, { createContext, useContext, ReactNode } from 'react';
import { useLocalStorage } from '@/hooks/use-local-storage';
import type { Booking, Destination } from '@/types';
import { useAuth } from './auth-context';

type BookingDetails = {
  checkIn: Date;
  checkOut: Date;
  guests: number;
}

interface BookingContextType {
  bookings: Booking[];
  addBooking: (destination: Destination, details: BookingDetails) => Booking | null;
  cancelBooking: (bookingId: string) => void;
  isBooked: (destinationId: string) => boolean;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [allBookings, setAllBookings] = useLocalStorage<Booking[]>('bookings', []);
  const { user } = useAuth();

  const userBookings = user ? allBookings.filter(b => b.userId === user.email) : [];

  const addBooking = (destination: Destination, details: BookingDetails): Booking | null => {
    if (!user || !user.email) {
      console.error("User must be logged in to book.");
      return null;
    }
    const newBooking: Booking = {
      id: `${user.email}-${destination.id}-${Date.now()}`,
      userId: user.email,
      destination,
      bookingDate: new Date().toISOString(),
      checkIn: details.checkIn.toISOString(),
      checkOut: details.checkOut.toISOString(),
      guests: details.guests
    };
    setAllBookings(prev => [...prev, newBooking]);
    return newBooking;
  };

  const cancelBooking = (bookingId: string) => {
    setAllBookings(prev => prev.filter(b => b.id !== bookingId));
  };
  
  const isBooked = (destinationId: string): boolean => {
    if (!user) return false;
    return userBookings.some(b => b.destination.id === destinationId);
  }

  const value = { bookings: userBookings, addBooking, cancelBooking, isBooked };

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (context === undefined) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
}
