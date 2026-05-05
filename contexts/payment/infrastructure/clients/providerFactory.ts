import {PaymentProviderFactoryPort, PaymentProviderPort} from '../../application/ports/payment-provider.port';
import { PaypalProvider } from './paypalProvider';
import { StripeProvider } from './stripeProvider';

export class PaymentProviderFactory implements PaymentProviderFactoryPort{
  private readonly providers: PaymentProviderPort[];
  constructor() {
    this.providers = [new PaypalProvider(), new StripeProvider()];
  }
  getProvider(priority: number): PaymentProviderPort {
    if (priority > this.providers.length || priority < 1)
      throw new Error('invalid provider priority');
    return this.providers[priority - 1];
  }

  getProvidersOrderedByPriority(): PaymentProviderPort[] {
    return this.providers;
  }
}
