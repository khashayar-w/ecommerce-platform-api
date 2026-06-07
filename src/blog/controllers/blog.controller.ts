import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  Query,
  UseGuards,
} from '@nestjs/common';
import { BlogDto } from '../dtos/blog.dto';
import { BlogService } from '../services/blog.service';
import { BlogQueryDto } from '../dtos/blog-query.dto';
import { ApiBearerAuth, ApiHeader } from '@nestjs/swagger';
import { UpdateBlogDto } from '../dtos/update-blog.dto';
import { JwtGuard } from 'src/shared/guards/jwt.guard';
import { User } from 'src/shared/decorators/user.decoratore';
import { RoleGuard } from 'src/shared/guards/role.guard';
import { Role } from 'src/user/schemas/user.schema';
import { UrlPipe } from 'src/shared/pipes/url.pipe';
// برای اینکه هر بار نیایم برای تست  درخواست ها مقدار ای پی ای کی رو وارد نکنم این کد رو کاممنت کردم
// @ApiHeader({ name: 'apikey', description: 'API KEY' })
@Controller('blog')
@UseGuards(JwtGuard, new RoleGuard([Role.Admin, Role.CopyRighter]))
@ApiBearerAuth()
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
  create(@Body(UrlPipe) body: BlogDto, @User() user: string): object {
    return this.blogService.createBlog(body, user);
  }
  @Patch(':id')
  update(@Param('id') id: string, @Body(UrlPipe) body: UpdateBlogDto) {
    return this.blogService.updateBlog(id, body);
  }
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.blogService.deleteBlog(id);
  }
}
