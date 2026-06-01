import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Query,
  Param,
  Patch,
} from '@nestjs/common';
import { BlogCategoryQueryDto } from 'src/blog/dtos/blog-category-query.dto';
import { BlogCategoryDto } from 'src/blog/dtos/blog-category.dto';
import { BlogCategoryService } from '../services/blog-category.service';
import { UpdateBlogCategoryDto } from '../dtos/update-blog-category.dto';

@Controller('blog-category')
export class BlogCategoryController {
  constructor(private readonly blogCategoryService: BlogCategoryService) {}

  @Get()
  findAll(@Query() queryParams: BlogCategoryQueryDto) {
    return this.blogCategoryService.findAll(queryParams);
  }
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.blogCategoryService.findOne(id);
  }

  @Post()
  create(@Body() Body: BlogCategoryDto) {
    return this.blogCategoryService.createBlogCategory(Body);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() body: UpdateBlogCategoryDto) {
    return this.blogCategoryService.updateBlogCategory(id, body);
  }

  @Delete('id')
  delete(@Param('id') id: string) {
    return this.blogCategoryService.deleteBlogCategory(id);
  }
}
