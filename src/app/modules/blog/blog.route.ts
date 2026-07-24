// src/app/modules/blog/blog.route.ts
import express from 'express';
import auth from '../../middlewares/auth';
import validateRequest from '../../middlewares/validateRequest';
import { BlogControllers } from './blog.controller';
import { BlogValidation } from './blog.validation';

const router = express.Router();

router.post(
  '/',
  auth('user', 'admin'),
  validateRequest(BlogValidation.createBlogValidationSchema),
  BlogControllers.createBlog,
);

router.get(
  '/',
  validateRequest(BlogValidation.getBlogsValidationSchema),
  BlogControllers.getAllBlogs,
);

router.patch(
  '/:id',
  auth('user'),
  validateRequest(BlogValidation.updateBlogValidationSchema),
  BlogControllers.updateBlog,
);

router.delete(
  '/:id',
  auth('user', 'admin'),
  validateRequest(BlogValidation.blogIdParamValidationSchema),
  BlogControllers.deleteBlog,
);

export const BlogRoutes = router;
