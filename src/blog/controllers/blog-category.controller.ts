import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Query,
  Param,
  Patch,
  UseGuards,
} from '@nestjs/common';
import { BlogCategoryQueryDto } from 'src/blog/dtos/blog-category-query.dto';
import { BlogCategoryDto } from 'src/blog/dtos/blog-category.dto';
import { BlogCategoryService } from '../services/blog-category.service';
import { UpdateBlogCategoryDto } from '../dtos/update-blog-category.dto';
import { JwtGuard } from 'src/shared/guards/jwt.guard';
import { ApiBearerAuth } from '@nestjs/swagger';
import { RoleGuard } from 'src/shared/guards/role.guard';
import { Role } from 'src/user/schemas/user.schema';
import { UrlPipe } from 'src/shared/pipes/url.pipe';

@Controller('blog-category')
@UseGuards(JwtGuard, new RoleGuard([Role.Admin, Role.CopyRighter]))
@ApiBearerAuth()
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
  create(@Body(UrlPipe) Body: BlogCategoryDto) {
    return this.blogCategoryService.createBlogCategory(Body);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body(UrlPipe) body: UpdateBlogCategoryDto) {
    return this.blogCategoryService.updateBlogCategory(id, body);
  }

  @Delete('id')
  delete(@Param('id') id: string) {
    return this.blogCategoryService.deleteBlogCategory(id);
  }
}
