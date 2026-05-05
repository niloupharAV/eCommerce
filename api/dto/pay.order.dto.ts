import { IsString, IsInt, Min } from 'class-validator';

export class PayOrderDto {
  @IsString()
  orderId: string;
  @IsString()
  customerId: string;
  @IsInt()
  @Min(0)
  amount: number;
}
