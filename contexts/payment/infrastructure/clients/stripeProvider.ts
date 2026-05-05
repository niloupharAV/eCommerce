import {
  PaymentProviderPort,
  PaymentResult,
  PaymentResultStatus,
} from '../../application/ports/payment-provider.port';
import { randomUUID } from 'crypto';

export class StripeProvider implements PaymentProviderPort {
  name = 'STRIPE';
  credit(idempotencyKey: string, data): PaymentResult {
    return new PaymentResult(
      idempotencyKey,
      PaymentResultStatus.SUCCEEDED,
      randomUUID(),
    );
  }

  debit(idempotencyKey: string, data): PaymentResult {
    const status =
      Math.random() < 0.7
        ? PaymentResultStatus.SUCCEEDED
        : PaymentResultStatus.FAILED;
    return new PaymentResult(idempotencyKey, status, randomUUID());
  }

  inquiry(idempotencyKey: string): PaymentResult {
    const status =
      Math.random() < 0.7
        ? PaymentResultStatus.SUCCEEDED
        : PaymentResultStatus.FAILED;
    return new PaymentResult(idempotencyKey, status, randomUUID());
  }
}
