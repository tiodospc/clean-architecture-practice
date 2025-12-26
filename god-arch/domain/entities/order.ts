import type { OrderItem } from "./orderItem.js";

export class Order {
  total = 0

  constructor(
    public custumerId: string,
    public items: OrderItem[]
  ){}
}
