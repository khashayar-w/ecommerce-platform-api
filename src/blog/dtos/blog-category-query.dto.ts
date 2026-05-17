import { GeneralQueryDto } from 'src/shared/dtos/general-query.dto';
export enum Sort {
  Title = 'title',
  CreatedAt = 'createdAt',
  UpdatedAt = 'updatedAt',
}
export class BlogCategoryQueryDto extends GeneralQueryDto {}
