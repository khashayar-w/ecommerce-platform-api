import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Product } from './schemas/product.schema';
import { Model } from 'mongoose';
import { ProductQueryDto } from './dtos/product-query.dto';
import { sortFunction } from 'src/shared/utils/sort-utils';
import { Sort } from 'src/shared/dtos/general-query.dto';
import { ProductDto } from './dtos/product.dto';
import { UpdateProductDto } from './dtos/update -product.dto';
import { deleteImage } from 'src/shared/utils/file-utils';

@Injectable()
export class ProductService {
  constructor(
    @InjectModel(Product.name) private readonly productModel: Model<Product>,
  ) {}

  async findAll(queryParams: ProductQueryDto, selectObject: any = { __v: 0 }) {
    const {
      limit = 5,
      page = 1,
      sort,
      title,
      category,
      exclude,
      url,
    } = queryParams;
    const query: any = {};
    if (title) {
      query.title = { $regex: title, $options: 'i' };
    }
    if (url) {
      query.url = url;
    }
    if (category) {
      query.category = category;
    }
    if (exclude?.length) {
      query._id = { $nin: exclude };
    }
    const sortObject = sortFunction(sort ?? Sort.UpdatedAt);
    const products = await this.productModel
      .find(query)
      .populate('category', { title: 1 })
      .sort(sortObject)
      .select(selectObject)
      .skip(page - 1)
      .limit(limit)
      .exec();
    const count = await this.productModel.countDocuments(query);
    if (count >= 1) {
      return { count, products };
    } else {
      return { message: 'Empty array' };
    }
  }

  async findOne(id: string, selectObject: any = { __v: 0 }) {
    const product = await this.productModel
      .findOne({ _id: id })
      .populate('category', { title: 1 })
      .select(selectObject)
      .exec();
    if (product) {
      return product;
    } else {
      throw new NotFoundException();
    }
  }

  async findOneWithUrl(url: string, selectObject: any = { __v: 0 }) {
    const product = await this.productModel
      .findOne({ url: url })
      .populate('category', { title: 1 })
      .select(selectObject)
      .exec();
    if (product) {
      return product;
    } else {
      throw new NotFoundException();
    }
  }

  async create(body: ProductDto) {
    const newProduct = new this.productModel(body);
    await newProduct.save();
    return newProduct;
  }

  async update(id: string, body: UpdateProductDto) {
    const product = await this.findOne(id, { _id: 1, image: 1 });
    if (body?.images?.length) {
      for (const image of product?.images) {
        if (!body.images.includes(image)) {
          await deleteImage(image, 'product');
        }
      }
    }
    return await this.productModel.findByIdAndUpdate(id, body, { new: true });
  }

  async delete(id: string) {
    const product = await this.findOne(id);

    for (const image of product?.images) {
      await deleteImage(image, 'product');
    }
    await product.deleteOne();

    return product;
  }
}