import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  Query,
} from '@nestjs/common';
import { BlogDto } from '../dtos/blog.dto';
import { BlogService } from '../services/blog.service';
import { BlogQueryDto } from '../dtos/blog-query.dto';
import { ApiHeader } from '@nestjs/swagger';
@ApiHeader({ name: 'apikey', description: 'API KEY' })
@Controller('blog')
export class BlogController {
  constructor(private readonly blogService: BlogService) {}
  @Get()
  findAll(@Query() queryParams: BlogQueryDto) {
    return this.blogService.findAll(queryParams);
  }
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.blogService.findOne(id);
  }
  @Post()
  create(@Body() body: BlogDto): object {
    return this.blogService.createBlog(body);
  }
  @Put(':id')
  update(@Param('id') id: string, @Body() body: BlogDto) {
    return this.blogService.updateBlog(id, body);
  }
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.blogService.deleteBlog(id);
  }
}
