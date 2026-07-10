import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { User, userSchema } from './schemas/user.schema';
import { AuthController } from './auth.controller';
import { PanelController } from './controllers/panel.controller';
import { Address, addressSchema } from './schemas/address.schema';
import { AddressService } from './address.service';
@Module({
  imports: [
    MongooseModule.forFeature([
      { name: User.name, schema: userSchema },
      {
        name: Address.name,
        schema: addressSchema,
      },
    ]),
  ],
  controllers: [UserController, AuthController, PanelController],
  providers: [UserService, AddressService],
})
export class UserModule {}
