import { Order } from "../types/Order";
import { Observer } from "./IObserver";

/**
 * Interfaz que contiene la definición de los métodos que tiene que
 * tener un objeto observable.
 */
export interface Observable {
  subscribe(observer: Observer): void;
  unsubscribe(observer: Observer): void;
  notify(order: Order): void;
}