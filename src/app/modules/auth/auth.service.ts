// src/app/modules/auth/auth.service.ts
import bcrypt from 'bcrypt';
import jwt, { type Secret, type SignOptions } from 'jsonwebtoken';
import config from '../../config';
import AppError from '../../errors/AppError';
import { User } from '../user/user.model';
import { TJwtPayload, TLoginUser, TRegisterUser } from './auth.interface';
import { TUserRole } from '../user/user.interface';
import e from 'cors';

const registerUserIntoDB = async (payload: TRegisterUser) => {
  const existingUser = await User.isUserExistsByEmail(payload.email);

console.log(existingUser?.constructor.name);

  if (existingUser) {
    throw new AppError(400, 'User already exists');
  }

  const user = await User.create(payload);
  // console.log('user', user);
  return {
    _id: String(user._id),
    name: user.name,
    email: user.email,
  };
};

const loginUser = async (payload: TLoginUser) => {
  const user = await User.isUserExistsByEmail(payload.email);
  console.log('user', user);

  if (!user) {
    throw new AppError(401, 'Invalid credentials');
  }

  if (user.isBlocked) {
    throw new AppError(403, 'This user is blocked');
  }

  const isPasswordMatched = await bcrypt.compare(
    payload.password,
    user.password,
  );

  console.log('isPasswordMatched', isPasswordMatched);

  if (!isPasswordMatched) {
    throw new AppError(401, 'Invalid credentials');
  }

  if (!config.jwt_access_secret) {
    throw new AppError(500, 'JWT access secret is not configured');
  }

  const tokenData: TJwtPayload = {
  // userId: user.id, // _id এর বদলে শুধু id লিখলেই মঙ্গুজ নিজে থেকে স্ট্রিং দিবে
  // user._id.toString(), এটিও ObjectId-কে স্ট্রিং করে দেয়
  userId: String(user._id),
  email: user.email,
  role: user.role as TUserRole, // Type Casting বা Type Assertion
};

  type TJwtExpiresIn = NonNullable<SignOptions['expiresIn']>;

  const expiresIn: TJwtExpiresIn = (
    config.jwt_access_expires_in || '7d'
  ) as TJwtExpiresIn;

  const token = jwt.sign(tokenData, config.jwt_access_secret as Secret, {
    expiresIn,
  });

  console.log('token', token);

  return {
    token,
  };
};

export const AuthService = {
  registerUserIntoDB,
  loginUser,
};