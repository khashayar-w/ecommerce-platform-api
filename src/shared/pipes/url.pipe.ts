import {
  ArgumentMetadata,
  BadRequestException,
  Injectable,
  PipeTransform,
} from '@nestjs/common';

@Injectable()
export class UrlPipe implements PipeTransform {
  transform(value: any, metadata: ArgumentMetadata) {
    if (value?.url) {
      const url = /^[a-zA-Z0-9-]+$/;
      const newUrl = value.url.toLowerCase();
      const isValid = url.test(newUrl);
      if (!isValid) {
        throw new BadRequestException(
          'Invalid URL format. Only alphanumeric characters and hyphens (-) are allowed in the URL.',
        );
      }
      return { ...value, url: newUrl };
    }
    return value;
  }
}
