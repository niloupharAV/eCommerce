import { Inject } from '@nestjs/common';
import type { ProductRepository } from '../../order/interfaces/product.repository';
import { PRODUCT_REPO } from '../product.module';

export class ProductService {
  constructor(
    @Inject(PRODUCT_REPO)
    private readonly productRepo: ProductRepository,
  ) {}

  async getProductPrice(id: string) {
    const record = await this.productRepo.findById(id);
    return record?.price;
  }
}
