import type { Response } from 'express';

export function success(res: Response, data: unknown, statusCode = 200, meta?: object) {
  return res.status(statusCode).json({
    success: true,
    data,
    error: null,
    ...(meta ? { meta } : {}),
  });
}
