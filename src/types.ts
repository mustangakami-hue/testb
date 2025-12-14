export interface Property {
  id: string;
  title: string;
  host: string;
  location: string;
  price: number;
  rating: number;
  status: 'active' | 'inactive' | 'pending';
  image: string;
  bookings: number;
  revenue: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'host' | 'guest';
  joined: string;
  properties?: number;
  bookings?: number;
  status: 'active' | 'suspended';
  avatar: string;
}

export interface Booking {
  id: string;
  property: string;
  guest: string;
  checkIn: string;
  checkOut: string;
  amount: number;
  status: 'confirmed' | 'pending' | 'cancelled' | 'completed';
}

export interface Review {
  id: string;
  property: string;
  guest: string;
  rating: number;
  comment: string;
  date: string;
  status: 'approved' | 'pending' | 'flagged';
}

export interface Stats {
  totalRevenue: number;
  totalBookings: number;
  activeProperties: number;
  totalUsers: number;
  revenueChange: number;
  bookingsChange: number;
  propertiesChange: number;
  usersChange: number;
}
