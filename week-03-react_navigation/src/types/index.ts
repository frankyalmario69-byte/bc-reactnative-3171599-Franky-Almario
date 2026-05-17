export interface Item {
  id: string;
  name: string;
  description: string;
  status: 'pending' | 'in_transit' | 'delivered' | 'failed';
  origin: string;
  destination: string;
  driver: string;
  route: string;
  customer: string;
  weight: number;
  estimatedDelivery: string;
}
