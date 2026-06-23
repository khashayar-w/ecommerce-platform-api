import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { UserDto } from './dto/user.dto';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './schemas/user.schema';
import { Model } from 'mongoose';
import { UserQueryDto } from './dto/user-query.dto';
import { sortFunction } from 'src/shared/utils/sort-utils';
import { Sort } from 'src/shared/dtos/general-query.dto';
import { UpdateUserDto } from './dto/user-update.dto';
import { AuthDto } from './dto/auth.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<User>,
    private readonly jwtService: JwtService,
  ) {}
  async create(body: UserDto) {
    const newUser = new this.userModel(body);
    await newUser.save();
    return newUser;
  }

  async findAll(queryParams: UserQueryDto, selectObject: any = { __v: 0 }) {
    const { limit = 5, page = 1, firstName = '', sort } = queryParams;
    const query: any = {};
    if (firstName) {
      query.firstName = { $regex: firstName, $options: 'i' };
    }
    const sortObject = sortFunction(sort ?? Sort.UpdatedAt);

    const users = await this.userModel
      .find(query)
      .limit(limit)
      .skip(page - 1)
      .sort(sortObject)
      .select(selectObject)
      .exec();
    if (!users || users.length === 0) {
      throw new NotFoundException();
    }
    return users;
  }

  async findOne(id: string, selectObject: any = { __v: 0 }) {
    const user = await this.userModel
      .findOne({ _id: id })
      .select(selectObject)
      .exec();
    if (user) {
      return user;
    } else {
      throw new NotFoundException();
    }
  }

  async update(id: string, body: UpdateUserDto) {
    const newUser = await this.userModel.findByIdAndUpdate(id, body, {
      new: true,
    });
    return newUser;
  }

  async remove(id: string) {
    return await this.userModel.findByIdAndDelete(id);
  }

  async findByMobile(mobileNumber: string) {
    const user = await this.userModel.findOne({
      mobileNumber: mobileNumber,
    });
    if (!user) {
      throw new NotFoundException();
    }
    return user;
  }

  async signin(body: AuthDto) {
    const { mobileNumber, password } = body;
    const user = await this.findByMobile(mobileNumber);
    const userPassword = user.password;
    const isValid = await bcrypt.compare(password, userPassword);
    if (!isValid) {
      throw new BadRequestException('Password is not correct.');
    } else {
      const payload = { _id: user._id, role: user.role };
      const token = this.jwtService.sign(payload);
      return { token };
    }
  }
}
