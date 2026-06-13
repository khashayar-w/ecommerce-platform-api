import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { BlogCategory } from '../schemas/blog-category.schema';
import { Model } from 'mongoose';
import { BlogCategoryQueryDto } from '../dtos/blog-category-query.dto';
import { BlogCategoryDto } from '../dtos/blog-category.dto';
import { sortFunction } from 'src/shared/utils/sort-utils';
import { Sort } from 'src/shared/dtos/general-query.dto';
import { deleteImage } from 'src/shared/utils/file-utils';
import { UpdateBlogCategoryDto } from '../dtos/update-blog-category.dto';
@Injectable()
export class BlogCategoryService {
  constructor(
    @InjectModel(BlogCategory.name)
    private readonly blogCategoryModel: Model<BlogCategory>,
  ) {}
  // i change the tutorial type for selectObject /it was selectObject:any={__v:0} but i think its will make  a problem
  async findAll(
    queryParams: BlogCategoryQueryDto,
    selectObject: Record<string, number> = { __v: 0 },
  ) {
    const { page = 1, limit = 5, title, sort, url } = queryParams;
    const query: any = {};
    if (title) {
      const safeTitle = title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      query.title = { $regex: `^\\s?${safeTitle}`, $options: 'i' };
    }
    if (url) {
      query.url = { $regex: url, $options: 'i' };
    }
    const sortObject = sortFunction(sort ?? Sort.UpdatedAt);

    const categories = await this.blogCategoryModel
      .find(query)
      .skip(page - 1)
      .sort(sortObject)
      .limit(limit)
      .select(selectObject)
      .sort(sortObject)
      .exec();
    //just for checking empty arrays
    if (categories.length === 0) {
      return { message: 'Empty array' };
    }
    const count = await this.blogCategoryModel.countDocuments();
    return { count, categories };
  }
  async findOne(id: string, selectObject: any = { __v: 0 }) {
    const category = await this.blogCategoryModel
      .findOne({ _id: id })
      .select(selectObject)
      .exec();
    if (category) {
      return category;
    } else {
      throw new NotFoundException();
    }
  }

  async findOneWithUrl(url: string, selectObject: any = { _v: 0 }) {
    const category = await this.blogCategoryModel
      .findOne({ url: url })
      .select(selectObject)
      .exec();
    if (!category) {
      throw new BadRequestException();
    }
    return category;
  }

  async createBlogCategory(body: BlogCategoryDto) {
    const newCategory = new this.blogCategoryModel(body);
    await newCategory.save();
    return newCategory;
  }
  async updateBlogCategory(id: string, body: UpdateBlogCategoryDto) {
    const blogCategory = await this.findOne(id, { __id: 1, image: 1 });
    if (body?.image) {
      await deleteImage(blogCategory.image, 'blogCategory');
    }
    return await this.blogCategoryModel.findByIdAndUpdate(id, body, {
      new: true,
    });
  }

  async deleteBlogCategory(id: string) {
    const blogCategory = await this.findOne(id);
    await deleteImage(blogCategory.image, 'blogCategory');
    await blogCategory.deleteOne();
    //برای عملیات لاگ برداری که در دیتابیس ذخیزه میشود این کد پایین را اضافه کردیم که جواب ذخیره شود
    return blogCategory;
  }
}
