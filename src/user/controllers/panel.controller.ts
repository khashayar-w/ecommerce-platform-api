import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { UserService } from '../user.service';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { ChangePasswordDto } from '../dto/change-password.dto';
import { ChangePasswordPipe } from 'src/shared/pipes/change-password.pipe';
import { JwtGuard } from 'src/shared/guards/jwt.guard';
import { RoleGuard } from 'src/shared/guards/role.guard';
import { Role } from '../schemas/user.schema';
import { AddressService } from '../address.service';
import { AddressDto } from '../dto/address.dto';
import { User } from 'src/shared/decorators/user.decoratore';
import { UpdateAddressDto } from '../dto/update-address.dto';
@ApiTags('Personal Panel')
@UseGuards(JwtGuard, new RoleGuard([Role.User]))
@ApiBearerAuth()
@Controller('panel')
export class PanelController {
  constructor(
    private readonly userService: UserService,
    private readonly addressService: AddressService,
  ) {}
  @Post('address')
  createAddress(@Body() body: AddressDto, @User() user: string) {
    return this.addressService.create(body, user);
  }

  @Get('address/:id')
  findOneAddress(@Param('id') id: string) {
    return this.addressService.findOne(id);
  }
  @Patch('address/:id')
  editAddress(@Param('id') id: string, @Body() body: UpdateAddressDto) {
    return this.addressService.update(id, body);
  }
  @Delete('address/:id')
  deleteAddress(@Param('id') id: string) {
    return this.addressService.delete(id);
  }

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
