'use client';

import Image from 'next/image';
import { useAuth } from '@/contexts/auth-context';
import { useBooking } from '@/contexts/booking-context';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import type { Destination } from '@/types';
import { useToast } from '@/hooks/use-toast';

interface DestinationCardProps {
  destination: Destination;
}

export function DestinationCard({ destination }: DestinationCardProps) {
  const { isAuthenticated } = useAuth();
  const { addBooking, isBooked } = useBooking();
  const { toast } = useToast();

  const handleBook = () => {
    const booking = addBooking(destination);
    if (booking) {
      toast({
        title: "Booking Successful!",
        description: `You've booked a trip to ${destination.name}.`,
      });
    } else {
        toast({
            title: "Login Required",
            description: "Please log in to book a destination.",
            variant: "destructive"
        })
    }
  };
  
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
        <Button onClick={handleBook} disabled={!isAuthenticated || alreadyBooked} variant={alreadyBooked ? "secondary" : "default"}>
          {alreadyBooked ? "Booked" : "Book Now"}
        </Button>
      </CardFooter>
    </Card>
  );
}
