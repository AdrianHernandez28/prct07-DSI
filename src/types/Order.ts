import { Observer } from "../interfaces/IObserver";
import { OrderStatus } from "./OrderStatus";

/**
 * Typo de dato que representa un pedido
 */
export type Order = {
  id: string;
  status: OrderStatus;
  items: number;
}