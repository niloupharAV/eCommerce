import { ORDER_REPO } from '../../order.module';
import { Inject } from '@nestjs/common';
import type { OrderRepositoryPort } from '../ports/order.repository.port';
import { OrderStatus } from '../../domain/entities/order.entity';
import { OrderPaymentProcessEvent } from '../../../shared/events/order-payment-process.event';

export class OrderPaymentProcessHandler {
  constructor(
    @Inject(ORDER_REPO)
    private readonly orderRepo: OrderRepositoryPort,
  ) {}

  async execute(event: OrderPaymentProcessEvent) {
    await this.orderRepo.updateStatus(event.orderId, OrderStatus.PROCESSING);
  }
}
