import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { OrderCreatedHandler } from './application/handlers/order-created.handler';
import { PrismaWalletRepository } from './infrastructure/repository/prisma-wallet.repository';

export const WALLET_REPO = Symbol('WALLET_REPO');

@Module({
  imports: [CqrsModule],

  providers: [
    OrderCreatedHandler,

    {
      provide: WALLET_REPO,
      useClass: PrismaWalletRepository,
    },
  ],

  exports: [OrderCreatedHandler],
})
export class WalletModule {}
