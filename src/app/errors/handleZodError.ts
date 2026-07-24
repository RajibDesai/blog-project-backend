import { ZodError } from 'zod';
import { TGenericErrorResponse } from './error.types';

const handleZodError = (err: ZodError): TGenericErrorResponse => {
  const errorSources = err.issues.map((issue) => {
    const lastPath = issue.path[issue.path.length - 1];

    return {
      path:
        typeof lastPath === 'symbol'
          ? lastPath.toString()
          : lastPath === undefined
            ? ''
            : lastPath,
      message: issue.message,
    };
  });

  return {
    statusCode: 400,
    message: 'Validation Error',
    errorSources,
  };
};

export default handleZodError;