import type { WalletRepositoryPort } from '../ports/wallet.repository.port';
import { Inject } from '@nestjs/common';
import { WALLET_REPO } from '../../wallet.module';
import type { UnitOfWork } from '../../../shared/application/ports/unit-of-work.port';
import { Transaction } from '../../domain/entities/transaction.entity';
import { EventBus } from '@nestjs/cqrs';
import { OrderPaidEvent } from '../../../shared/events/order-paid.event';
import { OrderCreatedEvent } from '../../../shared/events/order-created.event';
import { OrderPaymentProcessEvent } from '../../../shared/events/order-payment-process.event';

export class OrderCreatedHandler {
  constructor(
    @Inject(WALLET_REPO)
    private readonly walletRepo: WalletRepositoryPort,
    private readonly uow: UnitOfWork,
    private readonly eventBus: EventBus,
  ) {}

  async payByWalletBalance(
    trx: any,
    data: { customerId: string; orderId: string; amount: number },
  ) {
    const wallet = await this.walletRepo.fetchWalletForUpdate(
      trx,
      data.customerId,
    );
    if (!wallet) {
      throw new Error('wallet not found');
    }
    if (wallet.balance >= data.amount) {
      const transaction = new Transaction(
        data.customerId,
        data.amount,
        `WALLET_${data.orderId}`,
        wallet.id,
      );

      await this.walletRepo.decrementBalance(trx, data.customerId, data.amount);
      await this.walletRepo.createWalletTransaction(trx, transaction);
      return new OrderPaidEvent(
        transaction.reference,
        data.orderId,
        true,
        data.amount,
        'wallet',
      );
    } else {
      return new OrderPaidEvent(
        null,
        data.orderId,
        false,
        data.amount,
        'wallet',
      );
    }
  }

  async execute(event: OrderCreatedEvent) {
    await this.eventBus.publish(new OrderPaymentProcessEvent(event.orderId));
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const result = await this.uow.runInTransaction(
      this.payByWalletBalance.bind(this),
      event,
    );
    await this.eventBus.publish(result);
  }
}
