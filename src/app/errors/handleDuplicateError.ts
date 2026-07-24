import { TGenericErrorResponse } from './error.types';

type TDuplicateError = Error & {
  code?: number;
  keyValue?: Record<string, string | number | boolean>;
};

const handleDuplicateError = (
  err: TDuplicateError,
): TGenericErrorResponse => {
  const duplicateField = Object.keys(err.keyValue || {})[0] || '';
  const duplicateValue = Object.values(err.keyValue || {})[0];

  return {
    statusCode: 400,
    message: 'Duplicate field error',
    errorSources: [
      {
        path: duplicateField,
        message: `${duplicateValue} already exists`,
      },
    ],
  };
};

export default handleDuplicateError;