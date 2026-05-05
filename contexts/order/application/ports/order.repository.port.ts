import { Order } from '../../domain/entities/order.entity';

export interface OrderRepositoryPort {
  save(order: Order): Promise<void>;
  updateStatus(orderId: string, status: string): Promise<void>;
  // findByCustomerId(customerId: string): Promise<Order[]>;
}
