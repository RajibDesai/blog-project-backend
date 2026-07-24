// src/app/modules/admin/admin.controller.ts
import { RequestHandler } from 'express';
import httpStatus from 'http-status';
import { AdminService } from './admin.service';

const blockUser: RequestHandler = async (req, res, next) => {
  try {
    await AdminService.blockUser(req.params.userId as string);

    res.status(httpStatus.OK).json({
      success: true,
      message: 'User blocked successfully',
      statusCode: httpStatus.OK,
    });
  } catch (error) {
    next(error);
  }
};

const deleteBlog: RequestHandler = async (req, res, next) => {
  try {
    await AdminService.deleteBlogByAdmin(req.params.id as string);

    res.status(httpStatus.OK).json({
      success: true,
      message: 'Blog deleted successfully',
      statusCode: httpStatus.OK,
    });
  } catch (error) {
    next(error);
  }
};

export const AdminController = {
  blockUser,
  deleteBlog,
};
