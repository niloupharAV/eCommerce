import { Injectable } from '@nestjs/common';
import { UnitOfWork } from '../../application/ports/unit-of-work.port';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaUnitOfWork implements UnitOfWork {
  constructor(private prisma: PrismaClient) {}
  async runInTransaction(method: any, args: any): Promise<any> {
    await this.prisma.$transaction(async (tx) => {
      {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-return,@typescript-eslint/no-unsafe-call
        return await method(tx, args);
      }
    });
  }
}
