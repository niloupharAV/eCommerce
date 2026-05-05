export class OrderCreatedEvent {
  constructor(
    public readonly orderId: string,
    public readonly amount: number,
    public readonly customerId: string,
  ) {}
}
