import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ShippingService } from '../services/shipping.service';
import { ApiBearerAuth } from '@nestjs/swagger';
import { JwtGuard } from 'src/shared/guards/jwt.guard';
import { RoleGuard } from 'src/shared/guards/role.guard';
import { Role } from 'src/user/schemas/user.schema';
import { ShippingDto } from '../dtos/shipping.dto';
import { ShippingQueryDto } from '../dtos/shipping-query.dto';
import { UpdateShippingDto } from '../dtos/update-shipping.dto';
@UseGuards(JwtGuard, new RoleGuard([Role.Admin]))
@ApiBearerAuth()
@Controller('shipping')
export class ShippingController {
  constructor(private readonly shippingService: ShippingService) {}

  @Get()
  findAll(@Query() queryParams: ShippingQueryDto) {
    return this.shippingService.findAll(queryParams);
  }
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.shippingService.findOne(id);
  }
  @Post()
  create(@Body() body: ShippingDto) {
    return this.shippingService.create(body);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() body: UpdateShippingDto) {
    return this.shippingService.update(id, body);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.shippingService.delete(id);
  }
}
