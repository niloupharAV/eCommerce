import { PrismaClient } from '@prisma/client';
import { OrderRepositoryPort } from '../../application/ports/order.repository.port';
import { Order } from '../../domain/entities/order.entity';

export class PrismaOrderRepository implements OrderRepositoryPort {
  constructor(private readonly prisma: PrismaClient) {}

  async save(order: Order) {
    await this.prisma.order.upsert({
      where: {
        id: order.id,
      },
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-expect-error
      create: {
        id: order.id,
        customerId: order.customerId,
        status: order.status,
        items: {
          create: order.items.map((item) => ({
            id: item.id,
            productId: item.productId,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
          })),
        },
      },
      update: {
        customerId: order.customerId,
        status: order.status,

        items: {
          deleteMany: {}, // remove old items
          create: order.items.map((item) => ({
            id: item.id,
            productId: item.productId,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
          })),
        },
      },
    });
  }
  // findByCustomerId(customerId: string): Promise<Order[]> {
  //   return Promise.resolve([]);
  // }

  async updateStatus(orderId: string, status: string) {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    await this.prisma.$queryRaw(`
        UPDATE "Order" SET "status" = '${status}'
        WHERE "id" = '${orderId}'
        FOR UPDATE
`);
  }
}
