import { Order } from "../entities/order.js";

export interface OrderRepository {
  save(order: Order): void;
}