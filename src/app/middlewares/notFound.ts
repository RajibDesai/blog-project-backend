// src/app/middlewares/notFound.ts
import { RequestHandler } from 'express';
import httpStatus from 'http-status';

const notFound: RequestHandler = (req, res) => {
  res.status(httpStatus.NOT_FOUND).json({
    success: false,
    message: 'API route not found',
    statusCode: httpStatus.NOT_FOUND,
    error: {
      details: [
        {
          path: req.originalUrl,
          message: 'API route not found',
        },
      ],
    },
  });
};

export default notFound;