import { PaymentProviderPort } from './payment-provider.port';

export interface PaymentProviderFactoryPort {
  getProvider(priority: number): PaymentProviderPort;
}
