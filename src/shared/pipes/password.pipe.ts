import {
  ArgumentMetadata,
  BadRequestException,
  Injectable,
  PipeTransform,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
@Injectable()
export class PasswordPipe implements PipeTransform {
  constructor(private readonly isNew: boolean) {}
  async transform(value: any, metadata: ArgumentMetadata) {
    if (value?.password) {
      const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^]).{6,}$/;
      const isValid = passwordRegex.test(value?.password);
      if (!isValid) {
        throw new BadRequestException(
          'Password must have at least 6 character include one capital word,one number and one of these specials (!@#$%^)',
        );
      } else {
        if (this.isNew) {
          const salt = await bcrypt.genSalt();
          const hashedPassword = await bcrypt.hash(value.password, salt);
          return { ...value, password: hashedPassword };
        } else {
          return value;
        }
      }
    }
    return value;
  }
}
