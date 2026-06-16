import {
  Controller,
  Query,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  UseGuards,
} from '@nestjs/common';
import { SeoService } from '../services/seo.service';
import { SeoQueryDto } from 'src/blog/schemas/seo-query.dto';
import { SeoDto } from '../dtos/seo.dto';
import { UpdateSeoDto } from '../dtos/update-seo.dto';
import { JwtGuard } from 'src/shared/guards/jwt.guard';
import { RoleGuard } from 'src/shared/guards/role.guard';
import { Role } from 'src/user/schemas/user.schema';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { UrlPipe } from 'src/shared/pipes/url.pipe';
@ApiTags('Seo')
@UseGuards(JwtGuard, new RoleGuard([Role.Admin, Role.CopyRighter]))
@ApiBearerAuth()
@Controller('seo')
export class SeoController {
  constructor(private readonly seoService: SeoService) {}

  @Get()
  findAll(@Query() queryParams: SeoQueryDto) {
    return this.seoService.findAll(queryParams, { _v: 0 });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.seoService.findOne(id, { _v: 0 });
  }
  @Post()
  create(@Body(UrlPipe) body: SeoDto) {
    return this.seoService.createSeo(body);
  }

  @Patch(':id')
  edit(@Param('id') id: string, @Body(UrlPipe) body: UpdateSeoDto) {
    return this.seoService.updateSeo(id, body);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.seoService.deleteSeo(id);
  }
}
