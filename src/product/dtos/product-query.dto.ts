import { GeneralQueryDto } from 'src/shared/dtos/general-query.dto';
import { IsOptional, IsString } from 'class-validator';

export class ProductQueryDto extends GeneralQueryDto {
  @IsOptional()
  @IsString()
  url?: string;

  @IsOptional()
  @IsString()
  category?: string;

  @IsOptional()
  @IsString()
  exclude?: string[];
}
