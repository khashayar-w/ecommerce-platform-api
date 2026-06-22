import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { ProductCategoryService } from '../product-category.service';
import { UrlPipe } from 'src/shared/pipes/url.pipe';
import { ProductCategoryDto } from '../dtos/product-category.dto';
import { UpdateProductCategoryDto } from '../dtos/update-product-category.dto';
import { ProductCategoryQueryDto } from '../dtos/product-category-query.dto';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtGuard } from 'src/shared/guards/jwt.guard';
import { RoleGuard } from 'src/shared/guards/role.guard';
import { Role } from 'src/user/schemas/user.schema';
@ApiTags('ProductController')
@UseGuards(JwtGuard, new RoleGuard([Role.Admin, Role.CopyRighter]))
@ApiBearerAuth()
@Controller('product-category')
export class ProductCategoryController {
  constructor(
    private readonly productCategoryService: ProductCategoryService,
  ) {}

  @Get()
  findAll(@Query() queryParams: ProductCategoryQueryDto) {
    return this.productCategoryService.findAll(queryParams);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productCategoryService.findOne(id);
  }

  @Post()
  create(@Body(UrlPipe) Body: ProductCategoryDto) {
    return this.productCategoryService.create(Body);
  }
  @Patch(':id')
  updateProductCategory(
    @Param('id') id: string,
    @Body(UrlPipe) body: UpdateProductCategoryDto,
  ) {
    return this.productCategoryService.update(id, body);
  }

  @Delete(':id')
  deleteProductCategory(@Param('id') id: string) {
    return this.productCategoryService.delete(id);
  }
}
