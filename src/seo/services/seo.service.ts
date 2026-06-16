import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Seo } from '../schemas/seo.schema';
import { Model } from 'mongoose';
import { SeoQueryDto } from 'src/blog/schemas/seo-query.dto';
import { sortFunction } from 'src/shared/utils/sort-utils';
import { SeoDto } from '../dtos/seo.dto';
import { UpdateSeoDto } from '../dtos/update-seo.dto';
import { Sort } from 'src/shared/dtos/general-query.dto';

@Injectable()
export class SeoService {
  constructor(@InjectModel(Seo.name) private readonly seoModel: Model<Seo>) {}

  async findAll(
    queryParams: SeoQueryDto,
    selectObject: Record<string, number> = { _v: 0 },
  ) {
    const { limit = 5, page = 1, url, sort } = queryParams;
    const query: any = {};
    if (url) {
      query.url = { $regex: url, $options: 'i' };
    }
    const sortObject = sortFunction(sort ?? Sort.UpdatedAt);
    const seos = await this.seoModel
      .find(query)
      .limit(limit)
      .select(selectObject)
      .sort(sortObject)
      .skip(page - 1)
      .exec();
    const count = await this.seoModel.countDocuments(query);
    if (seos.length === 0) {
      return { message: 'Empty array' };
    }
    return { count, seos };
  }

  async findOne(id: string, selectObject: Record<string, number> = { __v: 0 }) {
    const seo = await this.seoModel
      .findOne({ _id: id })
      .select(selectObject)
      .exec();
    if (seo) {
      return seo;
    } else {
      throw new NotFoundException();
    }
  }

  async findOneWithUrl(url: string, selectObject = {}) {
    const seo = await this.seoModel
      .findOne({ url: url })
      .select(selectObject)
      .exec();
    if (seo) {
      return seo;
    } else {
      throw new NotFoundException();
    }
  }

  async createSeo(body: SeoDto) {
    const newSeo = new this.seoModel(body);
    await newSeo.save();
    return newSeo;
  }

  async updateSeo(id: string, body: UpdateSeoDto) {
    const newSeo = await this.seoModel.findByIdAndUpdate(id, body, {
      new: true,
    });
    return newSeo;
  }

  async deleteSeo(id: string) {
    const seo = await this.findOne(id);
    await seo.deleteOne();
    return seo;
  }
}
