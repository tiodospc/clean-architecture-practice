import type { OrderRepository } from "../domain/interfaces/OrderRepository.js";

export class OrderService {
  constructor(
    private readonly orderRepository: OrderRepository,
    private readonly productRepository: ProductRepository,
    private readonly userRepository: UserRepository,
    private readonly eventBus: EventBus,
  ) {}
  )
}