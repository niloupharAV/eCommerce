export class Wallet {
  constructor(
    public id: string,
    public customerId: string,
    public balance: number,
    public updatedAt: Date,
    public createdAt: Date,
  ) {}
}
