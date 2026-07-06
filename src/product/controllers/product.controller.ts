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
import { ProductService } from '../product.service';
import { ProductQueryDto } from '../dtos/product-query.dto';
import { UrlPipe } from 'src/shared/pipes/url.pipe';
import { ProductDto } from '../dtos/product.dto';
import { UpdateProductDto } from '../dtos/update -product.dto';
import { JwtGuard } from 'src/shared/guards/jwt.guard';
import { RoleGuard } from 'src/shared/guards/role.guard';
import { Role } from 'src/user/schemas/user.schema';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { StockDto } from '../dtos/stock.dto';
import { EditedBy } from '../schemas/inventory-record.schema';
import { InventoryRecordService } from '../inventory-record.service';
import { InventoryRecordQueryDto } from '../dtos/inventory-record-query.dto';
@ApiTags('Product')
@UseGuards(JwtGuard, new RoleGuard([Role.Admin, Role.CopyRighter]))
@ApiBearerAuth()
@Controller('product')
export class ProductController {
  constructor(
    private readonly productService: ProductService,
    private readonly inventoryRecordService: InventoryRecordService,
  ) {}

  @Get()
  findAll(@Query() queryParams: ProductQueryDto) {
    return this.productService.findAll(queryParams);
  }
  @Get('inventory-record')
  findAllInventoryRecords(@Query() queryParams: InventoryRecordQueryDto) {
    return this.inventoryRecordService.findAll(queryParams);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productService.findOne(id);
  }

  @Post()
  createProduct(@Body(UrlPipe) body: ProductDto) {
    return this.productService.create(body);
  }

  @Patch(':id ')
  updateProduct(
    @Param('id') id: string,
    @Body(UrlPipe) body: UpdateProductDto,
  ) {
    return this.productService.update(id, body);
  }

  @Patch('increase-stock')
  increaseStock(@Body() body: StockDto) {
    return this.productService.increaseStock(
      body.id,
      body.quantity,
      EditedBy.Admin,
    );
  }

  @Patch('decrease-stock')
  decreaseStock(@Body() body: StockDto) {
    return this.productService.decreaseStock(
      body.id,
      body.quantity,
      EditedBy.Admin,
    );
  }

  @Delete(':id')
  deleteProduct(@Param('id') id: string) {
    return this.productService.delete(id);
  }
}
