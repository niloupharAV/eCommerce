import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { ProductService } from './application/product.service';
import { PrismaProductRepository } from './infrastructure/repository/prisma-product.repository';

export const PRODUCT_REPO = Symbol('PRODUCT_REPO');
export const PRODUCT_READ_SERVICE = Symbol('PRODUCT_READ_SERVICE');

@Module({
  exports: [ProductService],

  imports: [CqrsModule],

  providers: [
    ProductService,

    {
      provide: PRODUCT_REPO,
      useClass: PrismaProductRepository,
    },
    {
      provide: PRODUCT_READ_SERVICE,
      useClass: ProductService,
    },
  ],
})
export class ProductModule {}
