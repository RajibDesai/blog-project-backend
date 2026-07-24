import { TUserRole } from '../user/user.interface';

export type TRegisterUser = {
  name: string;
  email: string;
  password: string;
};

export type TLoginUser = {
  email: string;
  password: string;
};

export type TJwtPayload = {
  userId: string;
  email: string;
  role: TUserRole; // এটি 'user' | 'admin' টাইপ নিশ্চিত করবে
};