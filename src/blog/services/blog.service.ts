import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Blog } from '../schemas/blog.schema';
import { Model } from 'mongoose';
import { BlogDto } from '../dtos/blog.dto';
import { BlogQueryDto, Sort } from '../dtos/blog-query.dto';
import { sortFunction } from 'src/shared/utils/sort-utils';
// import { title } from 'process';
import { deleteImage } from 'src/shared/utils/file-utils';
import { UpdateBlogDto } from '../dtos/update-blog.dto';

@Injectable()
export class BlogService {
  constructor(
    @InjectModel(Blog.name) private readonly blogModel: Model<Blog>,
  ) {}

  async findAll(queryParams: BlogQueryDto, selectObject: any = { __v: 0 }) {
    const {
      limit = 5,
      page = 1,
      title,
      sort,
      user,
      category,
      url,
      exclude,
    } = queryParams;
    const query: any = {};
    if (title) {
      query.title = { $regex: title, $options: 'i' };
    }
    if (user) {
      query.user = user;
    }
    if (category) {
      query.category = category;
    }
    if (url) {
      query.url = { $regex: url, $options: 'i' };
    }
    if (exclude?.length) {
      query.__id = { $nin: exclude };
    }
    // Provide default for 'sort' to satisfy type requirement
    const sortObject = sortFunction(sort ?? Sort.UpdatedAt);
    const blogs = await this.blogModel
      .find(query)
      .populate('category', {
        title: 1,
      })
      .skip(page - 1)
      .sort(sortObject)
      .select(selectObject)
      .limit(limit)
      .exec();
    const count = await this.blogModel.countDocuments();
    return { count, blogs };
  }
  async findOne(id: string, selectObject: any = { __v: 0 }) {
    const blog = await this.blogModel
      .findOne({ _id: id })
      .populate('category', {
        title: 1,
      })
      .select(selectObject)
      .exec();
    if (blog) {
      return blog;
    } else {
      throw new NotFoundException();
    }
  }

  async findOneWithUrl(url: string, selectObject: any = { _v: 0 }) {
    const blog = await this.blogModel
      .findOne({ url: url })
      .populate('category', { title: 1 })
      .select(selectObject)
      .exec();
    if (blog) {
      return blog;
    } else {
      throw new BadRequestException();
    }
  }
  async createBlog(body: BlogDto, user: string) {
    const newBlog = new this.blogModel({ ...body, user: user });
    await newBlog.save();
    return newBlog;
  }

  async updateBlog(id: string, body: UpdateBlogDto) {
    const blog = await this.findOne(id, { __id: 1, image: 1 });
    if (body?.image) {
      await deleteImage(blog.image, 'blog');
    }
    return await this.blogModel.findByIdAndUpdate(id, body, {
      new: true,
    });
  }
  async deleteBlog(id: string) {
    const blog = await this.findOne(id);

    await deleteImage(blog.image, 'blog');
    await blog.deleteOne();
    //برای عملیات لاگ برداری که در دیتابیس ذخیزه میشود این کد پایین را اضافه کردیم که جواب ذخیره شود
    return blog;
  }
}
