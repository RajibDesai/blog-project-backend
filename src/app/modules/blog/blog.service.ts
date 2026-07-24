// src/app/modules/blog/blog.service.ts
import { Types } from 'mongoose';
import AppError from '../../errors/AppError';
import { TGetBlogsQuery,TCreateBlogPayload,TUpdateBlogPayload } from './blog.interface';
import { Blog } from './blog.model';

const AUTHOR_FIELDS = 'name email' as const;

const createBlogIntoDB = async (
  payload: TCreateBlogPayload,
  authorId: string,
) => {
  const result = await Blog.create({
    ...payload,
    author: new Types.ObjectId(authorId),
  });

  // Cursor-এর পরামর্শ অনুযায়ী populate যুক্ত করা হলো
  await result.populate('author', AUTHOR_FIELDS);

  return result;
};

// Cursor-এর পরামর্শ অনুযায়ী Record<string, unknown> এর বদলে TGetBlogsQuery ব্যবহার করা হলো
const getAllBlogsFromDB = async (query: TGetBlogsQuery) => {
  const search = query.search;
  const sortBy = query.sortBy || 'createdAt';
  const sortOrder = query.sortOrder === 'asc' ? 'asc' : 'desc';
  const filter = query.filter;

  const filterQuery: Record<string, unknown> = {
    isPublished: true,
  };

  if (search) {
    filterQuery.$or = [
      { title: { $regex: search, $options: 'i' } },
      { content: { $regex: search, $options: 'i' } },
    ];
  }

  if (filter) {
    // Cursor-এর পরামর্শ অনুযায়ী string কে Types.ObjectId তে কাস্ট করা হলো
    filterQuery.author = new Types.ObjectId(filter);
  }

  const result = await Blog.find(filterQuery)
    .populate('author', AUTHOR_FIELDS)
    .sort({ [sortBy]: sortOrder });

  return result;
};

const updateBlogIntoDB = async (
  id: string,
  payload: TUpdateBlogPayload,
  userId: string,
) => {
  const blog = await Blog.findById(id);

  if (!blog) {
    throw new AppError(404, 'Blog not found');
  }

  if (blog.author.toString() !== userId) {
    throw new AppError(403, 'You can only update your own blog');
  }

  const result = await Blog.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  }).populate('author', AUTHOR_FIELDS);

  return result;
};

const deleteBlogFromDB = async (id: string, userId: string) => {
  const blog = await Blog.findById(id);

  if (!blog) {
    throw new AppError(404, 'Blog not found');
  }

  if (blog.author.toString() !== userId) {
    throw new AppError(403, 'You can only delete your own blog');
  }

  await Blog.findByIdAndDelete(id);

  return null;
};

const deleteBlogByAdminFromDB = async (id: string) => {
  const blog = await Blog.findById(id);

  if (!blog) {
    throw new AppError(404, 'Blog not found');
  }

  await Blog.findByIdAndDelete(id);

  return null;
};

export const BlogService = {
  createBlogIntoDB,
  getAllBlogsFromDB,
  updateBlogIntoDB,
  deleteBlogFromDB,
  deleteBlogByAdminFromDB,
};