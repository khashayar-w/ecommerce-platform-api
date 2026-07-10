import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtGuard } from 'src/shared/guards/jwt.guard';
import { ShippingQueryDto } from '../dtos/shipping-query.dto';
import { ShippingService } from '../services/shipping.service';

@ApiTags('Site Shipping')
@ApiBearerAuth()
@UseGuards(JwtGuard)
@Controller('site/shipping')
export class SiteShippingController {
  constructor(private readonly shippingService: ShippingService) {}

  @Get()
  findAll(@Query() queryParams: ShippingQueryDto) {
    return this.shippingService.findAll(queryParams);
  }
}
