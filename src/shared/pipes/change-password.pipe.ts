import {
  ArgumentMetadata,
  BadRequestException,
  Injectable,
  PipeTransform,
} from '@nestjs/common';
import { ChangePasswordDto } from 'src/user/dto/change-password.dto';
import { UserService } from 'src/user/user.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class ChangePasswordPipe implements PipeTransform {
  constructor(private readonly userService: UserService) {}
  async transform(value: ChangePasswordDto, metadata: ArgumentMetadata) {
    const { oldPassword, newPassword, id } = value;
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^]).{6,}$/;
    const isValidOldPassword = passwordRegex.test(oldPassword);
    const isValidNewPassword = passwordRegex.test(newPassword);

    if (!isValidOldPassword || !isValidNewPassword) {
      throw new BadRequestException(
        'Password must be at least 6 characters long and contain at least one uppercase letter, one number, and one special character (!@#$%^).',
      );
    }
    const user = await this.userService.findOne(id, { password: 1 });
    const isPasswordCorrect = await bcrypt.compare(oldPassword, user.password);
    if (!isPasswordCorrect) {
      throw new BadRequestException('Password is not correct.');
    }
    const salt = await bcrypt.genSalt();
    const hashedNewPassword = await bcrypt.hash(newPassword, salt);

    return { newPassword: hashedNewPassword, id: id };
  }
}
