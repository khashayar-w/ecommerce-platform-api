import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsPhoneNumber, IsString } from 'class-validator';
import { Role } from '../schemas/user.schema';

export class UserDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  firstName: string;
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  lastName: string;
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  @IsPhoneNumber('IR')
  mobileNumber: string;
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  password: string;

  @ApiProperty({ default: 'user' })
  @IsNotEmpty()
  @IsEnum(Role)
  role: Role;
}
