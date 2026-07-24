// src/app/middlewares/auth.ts
import { NextFunction, Request, Response } from 'express';
import httpStatus from 'http-status';
import jwt, { JwtPayload, Secret } from 'jsonwebtoken';
import config from '../config';
import AppError from '../errors/AppError';
import { TUserRole } from '../modules/user/user.interface';
import { User } from '../modules/user/user.model';

type TJwtDecodedUser = JwtPayload & {
  userId: string;
  email: string;
  role: TUserRole;
};

declare global {
  namespace Express {
    interface Request {
      user?: TJwtDecodedUser;
    }
  }
}

const auth = (...requiredRoles: TUserRole[]) => {
  return async (req: Request, _res: Response, next: NextFunction) => {
    try {
      const authorization = req.headers.authorization;
      // console.log('authorization', authorization);

      if (!authorization) {
        throw new AppError(httpStatus.UNAUTHORIZED, 'You are not authorized');
      }

      const token = authorization.startsWith('Bearer ')
        ? authorization.split(' ')[1]
        : authorization;

        // console.log('token', token);

      if (!token) {
        throw new AppError(httpStatus.UNAUTHORIZED, 'You are not authorized');
      }

      if (!config.jwt_access_secret) {
        throw new AppError(
          httpStatus.INTERNAL_SERVER_ERROR,
          'JWT access secret is not configured',
        );
      }

      const decodedUser = jwt.verify(
        token,
        config.jwt_access_secret as Secret,
      ) as TJwtDecodedUser;

      // console.log('decodedUser', decodedUser);

      const existingUser = await User.findById(decodedUser.userId);
      // console.log('existingUser', existingUser);

      if (!existingUser) {
        throw new AppError(httpStatus.NOT_FOUND, 'User not found');
      }

      if (existingUser.isBlocked) {
        throw new AppError(httpStatus.FORBIDDEN, 'This user is blocked');
      }

      if (requiredRoles.length && !requiredRoles.includes(decodedUser.role)) {
        throw new AppError(
          httpStatus.FORBIDDEN,
          'You do not have permission to access this route',
        );
      }

      req.user = decodedUser;

      next();
    } catch (error) {
      next(error);
    }
  };
};

export default auth;