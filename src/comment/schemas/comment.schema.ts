import { Document, Types } from 'mongoose';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Product } from 'src/product/schemas/product.schema';
import { User } from 'src/user/schemas/user.schema';

export enum CommentStatus {
  Pending = 'pending',
  Approved = 'approved',
  Denied = 'denied',
}

@Schema({
  timestamps: true,
})
export class Comment extends Document {
  @Prop({
    type: Types.ObjectId,
    ref: Product.name,
    required: true,
  })
  product: Product;

  @Prop({
    type: Types.ObjectId,
    ref: User.name,
    required: true,
  })
  user: User;

  @Prop({
    required: false,
    default: null,
  })
  content: string;

  @Prop()
  status: CommentStatus;
}

export const commentSchema = SchemaFactory.createForClass(Comment);
