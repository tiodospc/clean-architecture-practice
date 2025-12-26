import orders from "../orders.json" with { type: "json" };
import { OrderService } from "./OrderService.js";

const service = new OrderService()
const result = service.createOrder(orders)

console.log(result)

/**
O que está errado aqui
Classe faz tudo
Sem tipagem
Regra de negócio acoplada
Não extensível
Não testável
**/