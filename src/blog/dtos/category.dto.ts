import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CategoryDto {
  @ApiProperty({
    example: 'Programming',
    description: 'The title of the blog category',
  })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({
    example:
      'All about coding, programming languages and software development.',
    description: 'The description content of the blog category',
  })
  @IsString()
  @IsNotEmpty()
  content: string;
}
