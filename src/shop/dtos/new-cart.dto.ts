import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class NewCartDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  product: string;
}
