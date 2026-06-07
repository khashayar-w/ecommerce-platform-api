import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class BlogCategoryDto {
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
  @ApiProperty({
    description: 'The image of the blog post',
  })
  @IsString()
  @IsNotEmpty()
  image: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  url: string;
}
