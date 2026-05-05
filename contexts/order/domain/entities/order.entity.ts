import {randomUUID} from "crypto";

export enum OrderStatus {
  PENDING = 'PENDING',
  PROCESSING = 'PROCESSING',
  PAID = 'PAID',
  FAILED = 'FAILED',
}

export class OrderItem {
  constructor(
    public productId: string,
    public quantity: number,
    public unitPrice: number,
    public orderId: string,
    public id: string = randomUUID().toString(),
  ) {}
}

export class Order {
  constructor(
    public id: string,
    public customerId: string,
    public items: OrderItem[] = [],
    public status: OrderStatus,
  ) {}

  getTotalAmount() {
    let total = 0;
    for (const item of this.items) {
      total += item.quantity * item.unitPrice;
    }
    return total;
  }
}
