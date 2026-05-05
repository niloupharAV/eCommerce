import { Wallet } from '../../domain/entities/wallet.entity';

export interface WalletRepositoryPort {
  fetchWalletForUpdate(trx: any, customerId: string): Promise<Wallet | null>;
  decrementBalance(trx, customerId: string, amount: number): Promise<void>;
  createWalletTransaction(
    trx,
    data: {
      customerId: string;
      reference: string;
      walletId: string;
      amount: number;
    },
  ): Promise<void>;
}
