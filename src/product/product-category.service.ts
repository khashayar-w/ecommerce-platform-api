import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { ProductCategory } from './schemas/product-category.shema';
import { Model } from 'mongoose';
import {
  ProductCategoryQueryDto,
  Sort,
} from './dtos/product-category-query.dto';
import { sortFunction } from 'src/shared/utils/sort-utils';
import { ProductCategoryDto } from './dtos/product-category.dto';
import { UpdateProductCategoryDto } from './dtos/update-product-category.dto';
import { deleteImage } from 'src/shared/utils/file-utils';
@Injectable()
export class ProductCategoryService {
  constructor(
    @InjectModel(ProductCategory.name)
    private readonly productCategoryModel: Model<ProductCategory>,
  ) {}

  async findAll(
    queryParams: ProductCategoryQueryDto,
    selectObject: any = { __v: 0 },
  ) {
    const { page = 1, limit = 5, sort, title, url } = queryParams;
    const query: any = {};
    if (title) {
      query.title = { $regex: title, $options: 'i' };
    }
    if (url) {
      query.url = { $regex: url, $options: 'i' };
    }
    //this code below must test with sort ;
    const sortObject = sortFunction(sort ?? Sort.UpdatedAt);
    const productCategories = await this.productCategoryModel
      .find(query)
      .sort(sortObject)
      .select(selectObject)
      .skip(page - 1)
      .limit(limit)
      .exec();
    //this code is a test/quey input added for test;
    const count = await this.productCategoryModel.countDocuments(query);
    if (count === 0) {
      return { message: 'empty array' };
    }
    return { count, productCategories };
  }

  async findOne(id: string, selectObject: any = { _v: 0 }) {
    const productCategory = await this.productCategoryModel
      .findOne({ _id: id })
      .select(selectObject)
      .exec();
    if (!productCategory) {
      throw new NotFoundException();
    }
    return productCategory;
  }

  async findOneWithUrl(url: string, selectObject: any = { __v: 0 }) {
    const productCategory = await this.productCategoryModel
      .findOne({ url: url })
      .select(selectObject)
      .exec();
    if (productCategory) {
      return productCategory;
    } else {
      throw new NotFoundException();
    }
  }

  async create(body: ProductCategoryDto) {
    const newProductCategory = new this.productCategoryModel(body);
    await newProductCategory.save();
    return newProductCategory;
  }

  async update(id: string, body: UpdateProductCategoryDto) {
    const productCategory = await this.findOne(id, { _id: 1, image: 1 });

    if (body?.image && productCategory.image) {
      await deleteImage(productCategory.image, 'productCategory');
    }

    return await this.productCategoryModel.findByIdAndUpdate(id, body, {
      new: true,
    });
  }

  async delete(id: string) {
    const productCategory = await this.findOne(id);
    if (productCategory.image) {
      await deleteImage(productCategory.image, 'productCategory');
    }
    await this.productCategoryModel.findByIdAndDelete(id);

    return productCategory;
  }
}
