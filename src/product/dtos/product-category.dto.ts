import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class ProductCategoryDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  title: string;
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  content: string;
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  image: string;
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  url: string;
}
