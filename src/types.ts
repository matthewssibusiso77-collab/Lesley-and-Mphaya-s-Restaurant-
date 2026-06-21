export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Starters' | 'Mains' | 'Desserts' | 'Drinks';
  isVegetarian?: boolean;
  isSpicy?: boolean;
};

export type Reservation = {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  status: 'confirmed' | 'pending';
  specialRequests?: string;
  createdAt: string;
};
