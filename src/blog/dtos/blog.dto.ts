import { ApiProperty } from '@nestjs/swagger';
import { isNotEmpty, IsNotEmpty, IsString } from 'class-validator';

export class BlogDto {
  @ApiProperty({
    example: 'title',
    description: 'The title of the blog post',
  })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({
    example: 'content',
    description: 'The content of the blog post',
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

  @ApiProperty({
    example: 'category',
    description: 'The category of the blog post',
  })
  @IsString()
  @IsNotEmpty()
  category: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  url: string;
}
