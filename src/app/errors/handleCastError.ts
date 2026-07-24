import mongoose from 'mongoose';
import { TGenericErrorResponse } from './error.types';

const handleCastError = (
  err: mongoose.Error.CastError,
): TGenericErrorResponse => {
  return {
    statusCode: 400,
    message: 'Invalid ID',
    errorSources: [
      {
        path: err.path,
        message: err.message,
      },
    ],
  };
};

export default handleCastError;