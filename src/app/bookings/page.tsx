import BookingList from "./booking-list";

export default function BookingsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">
          My Bookings
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Here are all the amazing trips you've planned.
        </p>
      </div>

      <BookingList />
    </div>
  );
}
