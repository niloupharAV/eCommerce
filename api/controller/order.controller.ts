import { CreateOrderHandler } from '../../contexts/order/application/handlers/create-order.handler';
import { Body, Controller, Post } from '@nestjs/common';
import { CreateOrderDto } from '../dto/create.order.dto';

@Controller('orders')
export class OrderController {
  constructor(private readonly createOrder: CreateOrderHandler) {}

  @Post()
  create(@Body() dto: CreateOrderDto) {
    return this.createOrder.execute(dto);
  }
}
