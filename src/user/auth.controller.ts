import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AuthDto } from './dto/auth.dto';
import { PasswordPipe } from 'src/shared/pipes/password.pipe';
import { UserService } from './user.service';
import { SignUpDto } from './dto/sign-up.dto';
import { Role } from './schemas/user.schema';
@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
  constructor(private readonly userService: UserService) {}
  @Post('sign-in')
  signin(@Body(new PasswordPipe(false)) body: AuthDto) {
    return this.userService.signin(body);
  }

  @Post('sign-up')
  async signUp(@Body(new PasswordPipe(true)) body: SignUpDto) {
    const user = await this.userService.create({...body,role:Role.User})
    return user;
  }
}
