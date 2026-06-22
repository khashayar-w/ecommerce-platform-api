import { GeneralQueryDto } from 'src/shared/dtos/general-query.dto';
import { IsOptional, IsString } from 'class-validator';

export enum Sort {
  Title = 'title',
  CreatedAt = 'createdAt',
  UpdatedAt = 'updatedAt',
}
export class ProductCategoryQueryDto extends GeneralQueryDto {
  @IsOptional()
  @IsString()
  url?: string;
}
