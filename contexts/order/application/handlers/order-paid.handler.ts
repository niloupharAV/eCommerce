import { ORDER_REPO } from '../../order.module';
import { Inject } from '@nestjs/common';
import type { OrderRepositoryPort } from '../ports/order.repository.port';
import { EventBus } from '@nestjs/cqrs';
import { OrderPaidEvent } from '../../../shared/events/order-paid.event';
import { OrderStatus } from '../../domain/entities/order.entity';

export class CreateOrderHandler {
  constructor(
    @Inject(ORDER_REPO)
    private readonly orderRepo: OrderRepositoryPort,
    private readonly eventBus: EventBus,
  ) {}

  async execute(event: OrderPaidEvent) {
    if (event.source === 'wallet' && event.commit)
      await this.orderRepo.updateStatus(event.orderId, OrderStatus.PAID);
    else if (event.source === 'provider' && event.commit)
      await this.orderRepo.updateStatus(event.orderId, OrderStatus.PAID);
    else if (event.source === 'wallet' && !event.commit) {
      await this.orderRepo.updateStatus(event.orderId, OrderStatus.PROCESSING);
    } else if (event.source === 'provider' && !event.commit)
      await this.orderRepo.updateStatus(event.orderId, OrderStatus.FAILED);
  }
}
