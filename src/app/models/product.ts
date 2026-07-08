export interface Product {
  id: number;
  reference: string;
  name: string;
  description: string;
  priceHT: number;
  stock: number;
  createdAt: Date;
}