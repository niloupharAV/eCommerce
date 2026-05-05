import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { CreateOrderHandler } from './application/handlers/create-order.handler';
import { PrismaOrderRepository } from './infrastructure/repository/prisma-order.repository';
import { ProductModule } from '../product/product.module';

export const ORDER_REPO = Symbol('ORDER_REPO');

@Module({
  imports: [CqrsModule, ProductModule],

  providers: [
    CreateOrderHandler,

    {
      provide: ORDER_REPO,
      useClass: PrismaOrderRepository,
    },
  ],

  exports: [CreateOrderHandler],
})
export class OrderModule {}
