import { PrismaClient } from '@prisma/client';
import { WalletRepositoryPort } from '../../application/ports/wallet.repository.port';
import { Wallet } from '../../domain/entities/wallet.entity';

export class PrismaWalletRepository implements WalletRepositoryPort {
  constructor(private readonly prisma: PrismaClient) {}

  async fetchWalletForUpdate(
    trx: any,
    customerId: string,
  ): Promise<Wallet | null> {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call,@typescript-eslint/no-unsafe-member-access,@typescript-eslint/no-unsafe-assignment
    const [wallet]: any = await trx.$queryRaw(`
        SELECT * FROM "Wallet"
        WHERE "customerId" = '${customerId}'
        FOR UPDATE
`);
    if (!wallet) {
      return null;
    }

    return new Wallet(
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      wallet.id,
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      wallet.customerId,
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      wallet.balance,
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      wallet.updatedAt,
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      wallet.createdAt,
    );
  }

  async decrementBalance(trx, customerId: string, amount: number) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access,@typescript-eslint/no-unsafe-call
    await trx.wallet.update({
      where: { customerId },
      data: {
        balance: {
          decrement: amount,
        },
      },
    });
  }

  async createWalletTransaction(
    trx,
    data: {
      customerId: string;
      reference: string;
      walletId: string;
      amount: number;
    },
  ) {
    const { customerId, reference, walletId, amount } = data;
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call,@typescript-eslint/no-unsafe-member-access
    await trx.transaction.create({
      data: { reference, customerId, walletId, amount },
    });
  }
}
