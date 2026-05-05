export class Transaction {
  constructor(
    public customerId: string,
    public amount: number,
    public reference: string,
    public walletId: string,
  ) {}
}
