import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { OrderService } from '../services/order.service';
import { CreateOrderDto } from '../dtos/order.dto';
import { User } from 'src/shared/decorators/user.decoratore';
import { ApiBearerAuth } from '@nestjs/swagger';
import { JwtGuard } from 'src/shared/guards/jwt.guard';
import { BodyIdPipe } from 'src/shared/pipes/body-id.pipe';
@UseGuards(JwtGuard)
@ApiBearerAuth()
@Controller('site-order')
export class SiteOrderController {
  constructor(private readonly orderService: OrderService) {}

  @Post()
  createOrder(
    @Body(new BodyIdPipe(['cartId', 'shippingId', 'addressId']))
    body: CreateOrderDto,
    @User() user: string,
  ) {
    return this.orderService.createOrder(body, user);
  }
}
