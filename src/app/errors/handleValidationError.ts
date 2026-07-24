import mongoose from 'mongoose';
import { TGenericErrorResponse } from './error.types';

const handleValidationError = (
  err: mongoose.Error.ValidationError,
): TGenericErrorResponse => {
  const errorSources = Object.values(err.errors).map((error) => ({
    path: error.path,
    message: error.message,
  }));

  return {
    statusCode: 400,
    message: 'Validation Error',
    errorSources,
  };
};

export default handleValidationError;