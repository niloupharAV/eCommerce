export interface PaymentProviderPort {
  debit(idempotencyKey: string, data): PaymentResult;
  credit(idempotencyKey: string, data): PaymentResult;
  inquiry(idempotencyKey: string): PaymentResult;
  name: string;
}
export interface PaymentProviderFactoryPort {
  getProvider(priority: number): PaymentProviderPort;
  getProvidersOrderedByPriority(): PaymentProviderPort[];
}

export enum PaymentResultStatus {
  FAILED,
  SUCCEEDED,
  UNKNOWN,
}

export class PaymentResult {
  constructor(
    public idempotencyKey: string,
    public status: PaymentResultStatus,
    public reference: string,
  ) {}
}
