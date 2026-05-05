import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { PaymentProviderFactory } from './infrastructure/clients/providerFactory';
import { OrderPaidHandler } from './application/handlers/order-paid.handler';
import { PrismaPaymentRepository } from './infrastructure/repository/prisma-payment.repository';

export const PROVIDER_FACTORY = Symbol('PROVIDER_FACTORY');
export const PAYMENT_REPO = Symbol('PAYMENT_REPO');

@Module({
  imports: [CqrsModule],

  providers: [
    OrderPaidHandler,

    {
      provide: PROVIDER_FACTORY,
      useClass: PaymentProviderFactory,
    },
    {
      provide: PAYMENT_REPO,
      useClass: PrismaPaymentRepository,
    },
  ],

  exports: [OrderPaidHandler],
})
export class PaymentModule {}
