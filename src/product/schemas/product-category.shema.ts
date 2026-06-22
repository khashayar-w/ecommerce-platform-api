import { Prop, SchemaFactory, Schema } from '@nestjs/mongoose';
import { Document } from 'mongoose';
@Schema({ timestamps: true })
export class ProductCategory extends Document {
  @Prop()
  title: string;
  @Prop()
  content: string;
  @Prop()
  image: string;
  @Prop({
    required: true,
    unique: true,
    type: String,
  })
  url: string;
}

export const ProductCategorySchema =
  SchemaFactory.createForClass(ProductCategory);
