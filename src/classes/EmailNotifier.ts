import { Observer } from "../interfaces/IObserver";
import { Order } from "../types/Order";

/**
 * Clase que imprime por pantalla mensajes de correo notificando del
 * estado de un pedido
 */
export class EmailNotifier implements Observer {
  constructor() {}

  update(order: Order): void {
    switch(order.status) {
      case 'confirmed': 
        console.log(`El pedido con id ${order.id} ha sido confirmado`);
        break;
      case 'delivered':
        console.log(`El pedido con id ${order.id} ha sido entregado`);
        break;
      case 'shipped':
        console.log(`El pedido con id ${order.id} ha sido enviado`);
        break;
      case 'pending':
        console.log(`El pedido con id ${order.id} esta siendo procesado`);
        break;
    }
  }
}