import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AuthDto } from './dto/auth.dto';
import { PasswordPipe } from 'src/shared/pipes/password.pipe';
import { UserService } from './user.service';
@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
  constructor(private readonly userService:UserService) {}
  @Post('sign-in')
  signin(@Body(new PasswordPipe(false)) body: AuthDto) {
    return this.userService.signin(body);
  }
}
