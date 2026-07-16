import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { OrderItem } from '../schemas/order-item.schema';
import { Order } from '../schemas/order.schema';
import { CartService } from './cart.service';
import { CreateOrderDto } from '../dtos/order.dto';
import { ProductService } from 'src/product/product.service';
import { ShippingService } from './shipping.service';
import axios from 'axios';
import { EditedBy } from 'src/product/schemas/inventory-record.schema';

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

    const bankResponse = await this.createPaymentRequest(order.finalPrice);
    if (bankResponse.code === 100) {
      order.refId = bankResponse?.authority;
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
        await this.productService.decreaseStock(
          item.product._id.toString(),
          item.quantity,
          EditedBy.Order,
          order._id.toString(),
        );
      }
      await order.save();
      return order.refId;
    } else {
      throw new BadRequestException(
        'Failed to create payment request: could not connect to the bank gateway or the response was invalid.',
      );
    }
  }
  async findOrderByRefId(refId: string) {
    const order = await this.orderModel.findOne({ refId: refId });
    if (order) {
      return order;
    } else {
      throw new NotFoundException();
    }
  }
  async findOneOrder(id: string) {
    const order = await this.orderModel.findOne({ _id: id });
    if (order) {
      return order;
    } else {
      throw new NotFoundException();
    }
  }

  async checkOrder(id: string) {
    const order = await this.findOneOrder(id);
    const bankData = {
      merchant_id: process.env.MERCHANT_ID,
      amount: order.finalPrice * 10,
      authority: order.refId,
    };

    const response = await axios.post(process.env.BANK_VERIFY_URL!, bankData);
    return response?.data?.data
  }
  async createPaymentRequest(finalPrice: number) {
    const bankData = {
      amount: finalPrice * 10,
      description: 'About Order',
      merchant_id: process.env.MERCHANT_ID,
      callback_url: `${process.env.SERVER_URL}/site/order/callback`,
    };
    const response = await axios.post(process.env.BANK_URL!, bankData);
    return response?.data?.data;
  }
}
