import { PrismaClient } from '@prisma/client';
import { ProductRepository } from '../../application/ports/product.repository';

export class PrismaProductRepository implements ProductRepository {
  constructor(private readonly prisma: PrismaClient) {}
  async getProductById(
    id: string,
  ): Promise<{ id: string; price: number } | null> {
    const data = await this.prisma.product.findUnique({ where: { id } });
    if (!data) return null;

    return { id: data.id, price: data.price };
  }
}
