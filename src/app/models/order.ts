import { Client } from "./client";
import { OrderLine } from "./order-line";

export interface Order {

  id: number;

  number: string;

  orderDate: Date;

  status: number;

  totalHT: number;

  totalTTC: number;

  clientId: number;

  client?: Client;

  orderLines: OrderLine[];

}