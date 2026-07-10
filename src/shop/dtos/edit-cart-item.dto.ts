import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsPositive, IsString } from 'class-validator';

export class EditCartItemDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  cartItem: string;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty()
  @IsPositive()
  quantity: number;
}
