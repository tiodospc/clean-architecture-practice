import { OrderItem } from "../domain/entities/orderItem.js";

export class priceCalculator{
  static  calculate(items: OrderItem[]): number {
    return items.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  }
}