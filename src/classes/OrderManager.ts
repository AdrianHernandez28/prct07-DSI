import { Observable } from "../interfaces/IObservable";
import { Observer } from "../interfaces/IObserver";
import { Order } from "../types/Order";

/**
 * Clase que gestiona un conjunto de pedidos
 */
export class OrderManager implements Observable {
  /**Conjunto de pedidos que gestiona la clase */
  private orders: Order[] = [];
  /**Conjunto de subscriptores */
  private members: Observer[] = [];
  constructor() {}

  subscribe(observer: Observer): void {
    this.members.push(observer)
  }

  /**
   * Método que elimina un subscriptor de la coleccion
   * @param order - Pedido a desuscribir
   */
  unsubscribe(observer: Observer) {
    const index = this.members.indexOf(observer);
    if (index === -1) {
      throw new Error('El observador no esta subscrito');
    } else {
      this.orders.splice(index, 1);
    }
  }



  /**
   * Notificación con cada evento que le suceda al objeto observado.
   */
  notify(order: Order) {
    this.members.forEach(m => m.update(order));
  }

  /**
   * Método que registra un pedido en el sistema. 
   * @param order - Pedido que se desea añadir al sistema
   * 
   * Si ya existe un pedido con el mismo id, debe lanzar un error con el mensaje
   * "El pedido con id {id} ya existe".
   */
  addOrder(order: Order): void {
    if (this.orders.some(o => o.id === order.id)) {
      throw new Error(`El pedido con id ${order.id} ya existe`)
    } else {
      this.orders.push(order);
    }
  }

  /**
   * Método que devuelve el pedido correspondiente al id proporcionado
   * @param id - ID del pedido a buscar
   * @returns Devuelve el pedido correspondiente al id proporcionado, o undefined si no existe.
   */
  getOrder(id: string): Order | undefined {
    return this.orders.find(o => o.id === id);
  }

  /**
   * Método que cambia el estado de un pedido a confirmado
   * @param id - ID del pedido
   */
  confirmed(id: string): void {
    const order = this.getOrder(id);
    if (!order) {
      throw new Error(`El pedido con id ${id} no existe`);
    }
    order.status = "confirmed";
    this.notify(order);
  }
  /**
   * Método que cambia el estado de un pedido a enviado
   * @param id - ID del pedido
   */
  shipped(id: string): void {
    const order = this.getOrder(id);
    if (!order) {
      throw new Error(`El pedido con id ${id} no existe`);
    }
    order.status = "shipped";
    this.notify(order);
  }

  /**
   * Método que cambia el estado de un pedido a entregado
   * @param id - ID del pedido
   */
  delivered(id: string): void {
    const order = this.getOrder(id);
    if (!order) {
      throw new Error(`El pedido con id ${id} no existe`);
    }
    order.status = "delivered";
    this.notify(order);
  }

}