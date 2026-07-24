// src/app/modules/user/user.interface.ts
import { HydratedDocument, Model, Types } from 'mongoose';

export type TUserRole = 'admin' | 'user';

export type TUser = {
  name: string;
  email: string;
  password: string;
  role: TUserRole;
  isBlocked: boolean;
};

export type TUserDocument = HydratedDocument<TUser> & { _id: Types.ObjectId };


export interface UserModel extends Model<TUser> {
  isUserExistsByEmail(email: string): Promise<TUserDocument | null>;
}