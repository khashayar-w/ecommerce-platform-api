import { Controller, Get, Query } from '@nestjs/common';
import { BlogCategoryService } from '../services/blog-category.service';
import { BlogCategoryQueryDto } from '../dtos/blog-category-query.dto';
import { ApiTags } from '@nestjs/swagger';
@ApiTags('Public Blog ')
@Controller('site/blog')
export class SiteBlogController {
  constructor(private readonly blogCategoryService: BlogCategoryService) {}
  @Get('categories')
  findCategory(@Query() queryParams: BlogCategoryQueryDto) {
    return this.blogCategoryService.findAll(queryParams, {
      title: 1,
      image: 1,
      url: 1,
    });
  }
}
