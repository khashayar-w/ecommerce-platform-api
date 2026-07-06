import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';
import { Action, EditedBy } from '../schemas/inventory-record.schema';

export class InventoryRecordDto {
  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  quantity: number;

  @ApiProperty()
  @IsNotEmpty()
  @IsEnum(Action)
  action: Action;

  @ApiProperty()
  @IsNotEmpty()
  @IsEnum(EditedBy)
  editedBy: EditedBy;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  product: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  order?: string | null;
}
