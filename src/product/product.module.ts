import { Module } from '@nestjs/common';
import { ProductController } from './controllers/product.controller';
import { ProductService } from './product.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Product, productSchema } from './schemas/product.schema';
import {
  ProductCategory,
  ProductCategorySchema,
} from './schemas/product-category.shema';
import { ProductCategoryService } from './product-category.service';
import { ProductCategoryController } from './controllers/product-category.controller';
import { SiteProductController } from './controllers/site-product.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Product.name,
        schema: productSchema,
      },
      {
        name: ProductCategory.name,
        schema: ProductCategorySchema,
      },
    ]),
  ],
  controllers: [ProductController, ProductCategoryController, SiteProductController],
  providers: [ProductService, ProductCategoryService],
})
export class ProductModule {}
