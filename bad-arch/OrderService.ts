export class OrderService {
  createOrder(data: any){
    if (!data.custumerId) {
      throw new Error('custumerId is required')
    }

    let total = 0

    //Buscar por item e quantidade para preço total
    data.items.forEach((item: any) => {
      total += item.price * item.quantity
    })

    //Se o total passar de 300 da 10% de desconto
    if(total > 300) {
      total -= total * 0.1
    }

    //Simula a criação do pedido no banco
    console.log("Salvando pedido no banco")
    console.log("Enviando email de confirmação")
  }
}