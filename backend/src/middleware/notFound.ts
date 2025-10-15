import { Request, Response } from 'express';

/**
 * @summary
 * 404 Not Found middleware
 *
 * @description
 * Handles requests to undefined routes.
 *
 * @param {Request} req - Express request object
 * @param {Response} res - Express response object
 */
export function notFoundMiddleware(req: Request, res: Response): void {
  res.status(404).json({
    success: false,
    error: {
      code: 'NOT_FOUND',
      message: `Route ${req.method} ${req.path} not found`,
      details: undefined,
    },
    timestamp: new Date().toISOString(),
  });
}
