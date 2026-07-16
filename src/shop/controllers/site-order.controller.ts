import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Post,
  Query,
  Res,
  UseGuards,
} from '@nestjs/common';
import { OrderService } from '../services/order.service';
import { CreateOrderDto } from '../dtos/order.dto';
import { User } from 'src/shared/decorators/user.decoratore';
import { ApiBearerAuth } from '@nestjs/swagger';
import { JwtGuard } from 'src/shared/guards/jwt.guard';
import { BodyIdPipe } from 'src/shared/pipes/body-id.pipe';
import type { Response } from 'express';
import { OrderStatus } from '../schemas/order.schema';
import { CartService } from '../services/cart.service';
@UseGuards(JwtGuard)
@ApiBearerAuth()
@Controller('site-order')
export class SiteOrderController {
  constructor(
    private readonly orderService: OrderService,
    private readonly cartService: CartService,
  ) {}

  @Post()
  createOrder(
    @Body(new BodyIdPipe(['cartId', 'shippingId', 'addressId']))
    body: CreateOrderDto,
    @User() user: string,
  ) {
    return this.orderService.createOrder(body, user);
  }

  async callback(@Query() query: any, @Res() response: Response) {
    if (query.authority) {
      const order = await this.orderService.findOrderByRefId(query.authority);
      const bankResponse = await this.orderService.checkOrder(
        order._id.toString(),
      );
      if (bankResponse.status === 101) {
        order.status = OrderStatus.Paid;
        await this.cartService.removeCartAndItems(order.cart.toString());
      } else {
        order.status = OrderStatus.Canceled;
      }
      await order.save();
      return response.redirect('');
    } else {
      return response.redirect('');
    }
  }
}
