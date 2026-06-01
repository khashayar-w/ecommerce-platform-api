import { GeneralQueryDto } from 'src/shared/dtos/general-query.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';
export class UserQueryDto extends GeneralQueryDto {
  @ApiPropertyOptional({ type: String, description: 'Filter by user name' })
  @IsOptional()
  @IsString()
  firstName: string;
}
