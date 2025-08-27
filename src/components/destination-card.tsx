'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useAuth } from '@/contexts/auth-context';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import type { Destination } from '@/types';
import { BookingForm } from './booking-form';
import { useBooking } from '@/contexts/booking-context';

interface DestinationCardProps {
  destination: Destination;
}

export function DestinationCard({ destination }: DestinationCardProps) {
  const { isAuthenticated } = useAuth();
  const { isBooked } = useBooking();
  const [isDialogOpen, setDialogOpen] = useState(false);

  const alreadyBooked = isBooked(destination.id);

  return (
    <Card className="w-full flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
      <CardHeader className="p-0">
        <div className="relative h-56 w-full">
          <Image
            src={destination.image}
            alt={`Image of ${destination.name}`}
            layout="fill"
            objectFit="cover"
            data-ai-hint={`${destination.name} ${destination.location}`}
          />
        </div>
      </CardHeader>
      <CardContent className="p-6 flex-grow">
        <CardTitle className="font-headline text-2xl mb-2">{destination.name}</CardTitle>
        <CardDescription>{destination.description}</CardDescription>
      </CardContent>
      <CardFooter className="flex justify-between items-center p-6 pt-0 bg-muted/50">
        <p className="text-xl font-bold text-primary">${destination.price}</p>
        <Dialog open={isDialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button
              disabled={!isAuthenticated || alreadyBooked}
              variant={alreadyBooked ? 'secondary' : 'default'}
            >
              {alreadyBooked ? 'Booked' : 'Book Now'}
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Book Your Stay</DialogTitle>
              <DialogDescription>
                Fill in the details for your trip to {destination.name}.
              </DialogDescription>
            </DialogHeader>
            <BookingForm destination={destination} onBookingSuccess={() => setDialogOpen(false)} />
          </DialogContent>
        </Dialog>
      </CardFooter>
    </Card>
  );
}
