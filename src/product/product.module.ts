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
import {
  InventoryRecord,
  inventoryRecordSchema,
} from './schemas/inventory-record.schema';
import { InventoryRecordService } from './inventory-record.service';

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
      {
        name: InventoryRecord.name,
        schema: inventoryRecordSchema,
      },
    ]),
  ],
  controllers: [
    ProductController,
    ProductCategoryController,
    SiteProductController,
  ],
  providers: [ProductService, ProductCategoryService, InventoryRecordService],
  exports: [ProductService],
})
export class ProductModule {}
