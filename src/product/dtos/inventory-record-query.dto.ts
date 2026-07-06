import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';
import { GeneralQueryDto } from 'src/shared/dtos/general-query.dto';

export class InventoryRecordQueryDto extends GeneralQueryDto {
  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  product?: string;
}
