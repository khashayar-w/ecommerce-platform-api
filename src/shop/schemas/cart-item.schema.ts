import { Document, Types } from 'mongoose';
import { Schema, Prop, SchemaFactory } from '@nestjs/mongoose';
import { Product } from 'src/product/schemas/product.schema';
import { Cart } from './cart.schema';
@Schema({ timestamps: true })
export class CartItem extends Document {
  @Prop({ type: Types.ObjectId, ref: Product.name, required: true })
  product: Product;
  @Prop({
    type: Types.ObjectId,
    ref: Cart.name,
    required: true,
  })
  cart: Cart;
  @Prop({
    type: Number,
    required: false,
    default: 1,
  })
  quantity: number;
}

export const cartItemSchema = SchemaFactory.createForClass(CartItem);
