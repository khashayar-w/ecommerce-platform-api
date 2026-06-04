import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsPhoneNumber, IsString } from 'class-validator';

export class AuthDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  @IsPhoneNumber('IR')
  mobileNumber: string;
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  password: string;
}
