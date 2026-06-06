import { Document } from 'mongoose';
import { Schema, Prop, SchemaFactory } from '@nestjs/mongoose';
export enum Role {
  User = 'user',
  Admin = 'admin',
  CopyRighter = 'copyRighter',
}
@Schema({ timestamps: true })
export class User extends Document {
  @Prop()
  firstName: string;
  @Prop()
  lastName: string;
  @Prop({
    unique: true,
    type: String,
    required: true,
  })
  mobileNumber: string;
  @Prop()
  password: string;

  @Prop()
  role: Role;
}

export const userSchema = SchemaFactory.createForClass(User);
