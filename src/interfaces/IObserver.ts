import { Order } from "../types/Order";

/**
 * Interfaz que contiene el método update el cual posee los objetos
 * observadores
 */
export interface Observer {
  update(order: Order): void;
}