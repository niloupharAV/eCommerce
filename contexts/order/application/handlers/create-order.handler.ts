import { randomUUID } from 'crypto';
import { CreateOrderCommand } from '../commands/create-order.command';
import {
  Order,
  OrderItem,
  OrderStatus,
} from '../../domain/entities/order.entity';
import { ORDER_REPO } from '../../order.module';
import { Inject } from '@nestjs/common';
import type { OrderRepositoryPort } from '../ports/order.repository.port';
import { EventBus } from '@nestjs/cqrs';
import { OrderCreatedEvent } from '../../../shared/events/order-created.event';
import type { ProductServicePort } from '../ports/product.service.port';
import { PRODUCT_READ_SERVICE } from '../ports/product.service.port';

export class CreateOrderHandler {
  constructor(
    @Inject(ORDER_REPO)
    private readonly orderRepo: OrderRepositoryPort,
    @Inject(PRODUCT_READ_SERVICE)
    private readonly productReadService: ProductServicePort,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: CreateOrderCommand) {
    const orderId = randomUUID().toString();
    const orderItems = await Promise.all(
      command.items.map(async (i) => this.createOrderItem(i, orderId)),
    );
    // todo: check inventory
    const order = new Order(
      orderId,
      command.customerId,
      orderItems,
      OrderStatus.PENDING,
    );
    await this.orderRepo.save(order);
    await this.eventBus.publish(
      new OrderCreatedEvent(order.id, order.getTotalAmount(), order.customerId),
    );

    return order.id;
  }

  async createOrderItem(
    item: { productId: string; quantity: number },
    orderId: string,
  ) {
    const price = await this.productReadService.getProductPrice(item.productId);
    if (!price) {
      throw new Error('products not found');
    }
    return new OrderItem(item.productId, item.quantity, price, orderId);
  }
}
