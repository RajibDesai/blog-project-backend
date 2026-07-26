// src/app/modules/auth/auth.controller.ts
import { RequestHandler } from 'express';
import httpStatus from 'http-status';
import { AuthService } from './auth.service';

const registerUser: RequestHandler = async (req, res, next) => {
  const { body: Reqbody } = req;
  try {
    const result = await AuthService.registerUserIntoDB(Reqbody);

    res.status(httpStatus.CREATED).json({
      success: true,
      message: 'User registered successfully',
      statusCode: httpStatus.CREATED,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const loginUser: RequestHandler = async (req, res, next) => {
  const { body: Reqbody } = req;
  try {
    const result = await AuthService.loginUser(Reqbody);

    res.status(httpStatus.OK).json({
      success: true,
      message: 'Login successful',
      statusCode: httpStatus.OK,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const AuthController = {
  registerUser,
  loginUser,
};