import { Injectable, NotFoundException } from '@nestjs/common';
import { UserDto } from './dto/user.dto';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './schemas/user.schema';
import { Model } from 'mongoose';
@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<User>,
  ) {}
  async create(body: UserDto) {
    const newUser = new this.userModel(body);
    await newUser.save();
    return newUser;
  }

  async findAll() {
    const users = await this.userModel.find();
    if (!users || users.length === 0) {
      throw new NotFoundException();
    }
    return users;
  }

  async findOne(id: string) {
    return await this.userModel.findOne({ _id: id });
  }

  async update(id: string, body: UserDto) {
    const newUser = await this.userModel.findByIdAndUpdate(id, body, {
      new: true,
    });
    return newUser;
  }

  async remove(id: string) {
    return await this.userModel.findByIdAndDelete(id);
  }
}
