export interface User {
  email: string;
}

export interface Destination {
  id: string;
  name: string;
  location: string;
  description: string;
  price: number;
  image: string;
}

export interface Booking {
  id: string;
  userId: string;
  destination: Destination;
  bookingDate: string;
  checkIn: string;
  checkOut: string;
  guests: number;
}
