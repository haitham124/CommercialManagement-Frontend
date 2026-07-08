import { Product } from "./product";

export interface OrderLine {
  id: number;
  productId: number;
  product?: Product;

  quantity: number;

  unitPrice: number;

  totalLine: number;
}