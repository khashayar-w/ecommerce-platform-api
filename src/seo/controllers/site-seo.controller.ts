import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { SeoService } from '../services/seo.service';
import { UrlPipe } from 'src/shared/pipes/url.pipe';
import { SeoQueryDto } from 'src/blog/schemas/seo-query.dto';
@ApiTags('Public Seo')
@Controller('site-seo')
export class SiteSeoController {
  constructor(private readonly seoService: SeoService) {}
  @Get()
  getSeoItem(@Query(UrlPipe) queryParams: SeoQueryDto) {
    return this.seoService.findOneWithUrl(queryParams.url);
  }
}
