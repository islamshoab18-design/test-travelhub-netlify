
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/contexts/auth-context';
import { useBooking } from '@/contexts/booking-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Trash2, Frown, Calendar, Users } from 'lucide-react';
import { format, parseISO, isValid, differenceInCalendarDays } from 'date-fns';

export default function BookingList() {
  const { isAuthenticated } = useAuth();
  const { bookings, cancelBooking } = useBooking();
  const { toast } = useToast();

  const handleCancel = (bookingId: string, destinationName: string) => {
    cancelBooking(bookingId);
    toast({
      title: "Booking Canceled",
      description: `Your trip to ${destinationName} has been canceled.`,
      variant: "destructive"
    });
  };

  const getTotalPrice = (checkIn: string, checkOut: string, price: number, guests: number) => {
    if (!checkIn || !checkOut) {
        return price * guests;
    }

    const checkInDate = parseISO(checkIn);
    const checkOutDate = parseISO(checkOut);

    if (!isValid(checkInDate) || !isValid(checkOutDate)) {
        return price * guests;
    }

    const nights = differenceInCalendarDays(checkOutDate, checkInDate);
    return price * guests * (nights > 0 ? nights : 1);
  }

  if (!isAuthenticated) {
    return (
      <div className="text-center py-16">
        <Frown className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
        <h2 className="text-2xl font-semibold mb-2">You're not logged in!</h2>
        <p className="text-muted-foreground mb-4">Please log in to see your bookings.</p>
        <Button asChild>
          <Link href="/login">Back to Destinations</Link>
        </Button>
      </div>
    );
  }

  if (bookings.length === 0) {
    return (
      <div className="text-center py-16">
         <Frown className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
        <h2 className="text-2xl font-semibold mb-2">No bookings yet.</h2>
        <p className="text-muted-foreground mb-4">It's time to plan your next adventure!</p>
        <Button asChild>
            <Link href="/">Explore Destinations</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {bookings.map((booking) => (
        <Card key={booking.id} className="flex flex-col md:flex-row items-center overflow-hidden shadow-md">
          <div className="relative w-full h-56 md:w-1/3 md:h-auto">
            <Image
              src={booking.destination.image}
              alt={booking.destination.name}
              layout="fill"
              objectFit="cover"
            />
          </div>
          <div className="flex-grow w-full p-6">
            <CardHeader className="p-0">
                <CardTitle className="font-headline text-3xl">{booking.destination.name}</CardTitle>
                <p className="text-muted-foreground pt-1">{booking.destination.location}</p>
            </CardHeader>
            <CardContent className="p-0 mt-4 space-y-2">
                <div className="flex items-center gap-2 text-sm">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    {booking.checkIn && booking.checkOut && isValid(parseISO(booking.checkIn)) && isValid(parseISO(booking.checkOut)) ? (
                      <span>{format(parseISO(booking.checkIn), "PPP")} to {format(parseISO(booking.checkOut), "PPP")}</span>
                    ) : (
                      <span>Date not available</span>
                    )}
                </div>
                <div className="flex items-center gap-2 text-sm">
                    <Users className="w-4 h-4 text-muted-foreground" />
                    <span>{booking.guests} guest{booking.guests > 1 ? 's' : ''}</span>
                </div>
                <p className="text-xs text-muted-foreground pt-2">Booked on: {format(parseISO(booking.bookingDate), "PPP")}</p>
            </CardContent>
            <CardFooter className="p-0 mt-4 flex justify-between items-center">
                <p className="text-xl font-bold text-primary">${getTotalPrice(booking.checkIn, booking.checkOut, booking.destination.price, booking.guests)}</p>
                <Button variant="destructive" size="sm" onClick={() => handleCancel(booking.id, booking.destination.name)}>
                    <Trash2 className="mr-2 h-4 w-4" />
                    Cancel Booking
                </Button>
            </CardFooter>
          </div>
        </Card>
      ))}
    </div>
  );
}
