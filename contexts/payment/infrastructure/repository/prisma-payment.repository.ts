import { PrismaClient } from '@prisma/client';
import { PaymentRepositoryPort } from '../../application/ports/payment-repository.port';

export class PrismaPaymentRepository implements PaymentRepositoryPort {
  constructor(private readonly prisma: PrismaClient) {}

  insert(data) {}

  update(data) {}
}
