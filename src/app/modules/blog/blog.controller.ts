// src/app/modules/blog/blog.controller.ts
import { RequestHandler } from 'express';
import httpStatus from 'http-status';
import AppError from '../../errors/AppError';
import { BlogService } from './blog.service';
import { TGetBlogsQuery } from './blog.interface';

const createBlog: RequestHandler = async (req, res, next) => {
  try {
    const result = await BlogService.createBlogIntoDB(req.body, req.user!.userId);

    res.status(httpStatus.CREATED).json({
      success: true,
      message: 'Blog created successfully',
      statusCode: httpStatus.CREATED,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getAllBlogs: RequestHandler = async (req, res, next) => {
  try {
    const result = await BlogService.getAllBlogsFromDB(req.query as TGetBlogsQuery);

    res.status(httpStatus.OK).json({
      success: true,
      message: 'Blogs fetched successfully',
      statusCode: httpStatus.OK,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const updateBlog: RequestHandler = async (req, res, next) => {
  try {
    if (!req.user?.userId) {
      throw new AppError(httpStatus.UNAUTHORIZED, 'You are not authorized');
    }

    const result = await BlogService.updateBlogIntoDB(
      req.params.id as string,
      req.body,
      req.user.userId,
    );

    res.status(httpStatus.OK).json({
      success: true,
      message: 'Blog updated successfully',
      statusCode: httpStatus.OK,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const deleteBlog: RequestHandler = async (req, res, next) => {
  try {
    if (!req.user?.userId) {
      throw new AppError(httpStatus.UNAUTHORIZED, 'You are not authorized');
    }

    await BlogService.deleteBlogFromDB(req.params.id as string, req.user.userId);

    res.status(httpStatus.OK).json({
      success: true,
      message: 'Blog deleted successfully',
      statusCode: httpStatus.OK,
    });
  } catch (error) {
    next(error);
  }
};


export const BlogControllers = {
  createBlog,
  getAllBlogs,
  updateBlog,
  deleteBlog,
};
