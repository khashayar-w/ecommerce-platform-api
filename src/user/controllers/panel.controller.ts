import { Body, Controller, Get, Param, Patch, UseGuards } from '@nestjs/common';
import { UserService } from '../user.service';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { ChangePasswordDto } from '../dto/change-password.dto';
import { ChangePasswordPipe } from 'src/shared/pipes/change-password.pipe';
import { JwtGuard } from 'src/shared/guards/jwt.guard';
import { RoleGuard } from 'src/shared/guards/role.guard';
import { Role } from '../schemas/user.schema';
@ApiTags('Personal Panel')
@UseGuards(JwtGuard, new RoleGuard([Role.User]))
@ApiBearerAuth()
@Controller('panel')
export class PanelController {
  constructor(private readonly userService: UserService) {}

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.userService.findOne(id);
  }

  @Patch('change-password')
  changePassword(@Body(ChangePasswordPipe) body: ChangePasswordDto) {
    const { id, newPassword } = body;
    return this.userService.update(id, { password: newPassword });
  }
}
