import { Observer } from "../interfaces/IObserver";
import { Order } from "../types/Order";

/**
 * Clase que notifica del estado del inventario
 */
export class InventoryUpdater implements Observer {
  constructor() {}

  update(order: Order): void {
    if (order.items === 0) {
      console.log('No quedan articulos en stock');
    } else {
      order.items -= 1;
      console.log(`Quedan ${order.items} articulos en stock`);
    }
  }
}