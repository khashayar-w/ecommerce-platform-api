import { Sort } from '../dtos/general-query.dto';

type SortObject = { [key: string]: 1 | -1 };

export const sortFunction = (sort: Sort): SortObject => {
  if (sort === Sort.Title) {
    return { title: 1 };
  } else if (sort === Sort.CreatedAt) {
    return { createdAt: 1 };
  } else if (sort === Sort.LastName) {
    return { lastName: 1 };
  } else {
    return { updatedAt: -1 };
  }
};
