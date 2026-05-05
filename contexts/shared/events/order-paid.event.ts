export class OrderPaidEvent {
  constructor(
    public reference: string | null,
    public orderId: string,
    public commit: boolean,
    public amount: number,
    public source: string,
  ) {}
}
