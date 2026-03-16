import { describe, test, expect, beforeEach } from "vitest";
import { OrderManager } from "../src/classes/OrderManager";
import { Order } from "../src/types/Order";
import { EmailNotifier } from "../src/classes/EmailNotifier";

describe('OrderManager', () => {
    let orderCollection: OrderManager;
    let order1: Order;
    let order2: Order;
    let emailNoti: EmailNotifier;
  beforeEach(() => { 
    emailNoti = new EmailNotifier();
    orderCollection = new OrderManager();

    order1 = { id: "O1", status: "pending", items: 2 };
    order2 = { id: "O2", status: "pending", items: 2 };
    orderCollection.addOrder(order1);
    orderCollection.addOrder(order2);
  });

  describe('addOrder', () => {
    test('Añadimos un objeto nuevo', () => {
      const order3: Order = { id: "O4", status: "pending", items: 4 };
      orderCollection.addOrder(order3);
      expect(orderCollection.getOrder("O4")).toBe(order3);
    });
  });

  describe('Cambios de estados', () => {
    test('Cambiamos el estado de un pedido a delivered', () => {
      orderCollection.delivered("O1");
      expect(order1.status).toBe("delivered");  
    });

    test('Cambiamos el estado de un pedido a confirmed', () => {
      orderCollection.confirmed("O1");
      expect(order1.status).toBe("confirmed");   
    });

    test('Cambiamos el estado de un pedido a shipped', () => {
      orderCollection.shipped("O1");
      expect(order1.status).toBe("shipped");  
    });
  });

  describe('subscripciones', ()=> {
    test('suscrpicion', () => {
      orderCollection.subscribe(emailNoti);
      
    });
  });
});