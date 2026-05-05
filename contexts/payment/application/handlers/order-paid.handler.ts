import { Inject } from '@nestjs/common';
import { EventBus } from '@nestjs/cqrs';
import { OrderPaidEvent } from '../../../shared/events/order-paid.event';
import type { PaymentProviderFactoryPort } from '../ports/payment-provider.port';
import { PaymentResultStatus } from '../ports/payment-provider.port';
import type { PaymentRepositoryPort } from '../ports/payment-repository.port';
import { PAYMENT_REPO, PROVIDER_FACTORY } from '../../payment.module';

export class OrderPaidHandler {
  constructor(
    @Inject(PAYMENT_REPO)
    private readonly paymentRepo: PaymentRepositoryPort,
    @Inject(PROVIDER_FACTORY)
    private readonly providerFactory: PaymentProviderFactoryPort,
    private readonly eventBus: EventBus,
  ) {}

  async execute(event: OrderPaidEvent) {
    if (event.commit) {
      return;
    }
    let paid = false;
    let unknown = false;
    const providers = this.providerFactory.getProvidersOrderedByPriority();
    for (const provider of providers) {
      this.paymentRepo.insert({
        name: provider.name,
        status: PaymentResultStatus.UNKNOWN,
        // fields + status = unknown
      });

      const result = provider.debit(event.orderId, { amount: event.amount });
      if (result.status === PaymentResultStatus.SUCCEEDED) {
        this.paymentRepo.update({ ...result });
        paid = true;
        await this.eventBus.publish(
          new OrderPaidEvent(
            result.reference,
            event.orderId,
            true,
            event.amount,
            'provider',
          ),
        );
        break;
      } else if (result.status === PaymentResultStatus.UNKNOWN) {
        unknown = true;
        this.paymentRepo.update({ ...result });
        break;
      }
    }
    if (!unknown && !paid) {
      this.paymentRepo.updateAllToFailed(event.orderId);
      new OrderPaidEvent(null, event.orderId, false, event.amount, 'provider');
    }
  }
}
