import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Blog } from './schemas/blog.schema';
import { Model } from 'mongoose';
import { BlogDto } from './dtos/blog.dto';

@Injectable()
export class BlogService {
  constructor(
    @InjectModel(Blog.name) private readonly blogModel: Model<Blog>,
  ) {}

  async findAll() {
    return await this.blogModel.find().exec();
  }
  async findOne(id: string) {
    const blog = await this.blogModel.findOne({ _id: id }).exec();
    if (blog) {
      return blog;
    } else {
      throw new NotFoundException();
    }
  }
  async createBlog(body: BlogDto) {
    const newBlog = new this.blogModel(body);
    await newBlog.save();
    return newBlog;
  }

  async updateBlog(id: string, body: BlogDto) {
    const blog = await this.findOne(id);
    blog.title = body.title;
    blog.content = body.content;
    await blog.save();
    return blog;
  }
  async deleteBlog(id: string) {
    const blog = await this.findOne(id);
    await blog.deleteOne();
  }
}
