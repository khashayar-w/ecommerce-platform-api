import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class BlogDto {
  @ApiProperty({
    example: 'test title',
    description: 'The title of the blog post',
  })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({
    example: 'test content',
    description: 'The title of the blog post',
  })
  @IsString()
  @IsNotEmpty()
  content: string;
}
