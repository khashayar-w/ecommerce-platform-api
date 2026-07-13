import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { OrderItem } from '../schemas/order-item.schema';
import { Order } from '../schemas/order.schema';
import { CartService } from './cart.service';
import { CreateOrderDto } from '../dtos/order.dto';
import { ProductService } from 'src/product/product.service';
import { ShippingService } from './shipping.service';

@Injectable()
export class OrderService {
  constructor(
    @InjectModel(Order.name) private readonly orderModel: Model<Order>,
    @InjectModel(OrderItem.name)
    private readonly orderItemModel: Model<OrderItem>,
    private readonly cartService: CartService,
    private readonly shippingService: ShippingService,
    private readonly productService: ProductService,
  ) {}

  async findCart(id: string) {
    return await this.cartService.findCart(id);
  }

  async createOrder(body: CreateOrderDto, user: string) {
    const { cartId, addressId, shippingId } = body;
    const cart = await this.cartService.getCartDetails(cartId);
    const shipping = await this.shippingService.findOne(shippingId);
    const shippingPrice =
      cart.prices.totalWithDiscount < shipping.freeShippingThreshold
        ? shipping.price
        : 0;

    const order = new this.orderModel({
      user: user,
      shipping: shippingId,
      address: addressId,
      cart: cartId,
      totalWithDiscount: cart.prices.totalWithDiscount,
      totalWithoutDiscount: cart.prices.totalWithoutDiscount,
      shippingPrice: shippingPrice,
      finalPrice: cart.prices.totalWithDiscount + shippingPrice,
    });

    for (const item of cart.items) {
      const price = item?.product?.price;
      const discount = item?.product?.discount;
      const quantity = item?.quantity;

      const discountedPrice = price - price * (discount / 100);
      const itemPriceWithDiscount = discountedPrice * quantity;
      const itemPriceWithoutDiscount = price * quantity;
      const orderItem = new this.orderItemModel({
        product: item.product._id.toString(),
        order: order._id.toString(),
        quantity: item.quantity,
        priceWithDiscount: itemPriceWithDiscount,
        priceWithoutDiscount: itemPriceWithoutDiscount,
      });
      await orderItem.save();
    }
    await order.save();
  }
}
