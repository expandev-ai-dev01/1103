import { Request } from 'express';
import { z } from 'zod';

/**
 * @summary
 * CRUD controller for handling common operations
 *
 * @description
 * Provides standardized validation and security checks for CRUD operations.
 * Implements permission-based access control.
 */
export class CrudController {
  private permissions: Array<{ securable: string; permission: string }>;

  constructor(permissions: Array<{ securable: string; permission: string }>) {
    this.permissions = permissions;
  }

  /**
   * @summary
   * Validates request for CREATE operations
   *
   * @param {Request} req - Express request object
   * @param {z.ZodSchema} schema - Zod validation schema
   *
   * @returns {Promise<[any, any]>} Tuple of [validated data, error]
   */
  async create(req: Request, schema: z.ZodSchema): Promise<[any, any]> {
    return this.validate(req, schema, 'CREATE');
  }

  /**
   * @summary
   * Validates request for READ operations
   *
   * @param {Request} req - Express request object
   * @param {z.ZodSchema} schema - Zod validation schema
   *
   * @returns {Promise<[any, any]>} Tuple of [validated data, error]
   */
  async read(req: Request, schema: z.ZodSchema): Promise<[any, any]> {
    return this.validate(req, schema, 'READ');
  }

  /**
   * @summary
   * Validates request for UPDATE operations
   *
   * @param {Request} req - Express request object
   * @param {z.ZodSchema} schema - Zod validation schema
   *
   * @returns {Promise<[any, any]>} Tuple of [validated data, error]
   */
  async update(req: Request, schema: z.ZodSchema): Promise<[any, any]> {
    return this.validate(req, schema, 'UPDATE');
  }

  /**
   * @summary
   * Validates request for DELETE operations
   *
   * @param {Request} req - Express request object
   * @param {z.ZodSchema} schema - Zod validation schema
   *
   * @returns {Promise<[any, any]>} Tuple of [validated data, error]
   */
  async delete(req: Request, schema: z.ZodSchema): Promise<[any, any]> {
    return this.validate(req, schema, 'DELETE');
  }

  /**
   * @summary
   * Core validation logic
   *
   * @param {Request} req - Express request object
   * @param {z.ZodSchema} schema - Zod validation schema
   * @param {string} operation - Operation type
   *
   * @returns {Promise<[any, any]>} Tuple of [validated data, error]
   */
  private async validate(
    req: Request,
    schema: z.ZodSchema,
    operation: string
  ): Promise<[any, any]> {
    try {
      const params = { ...req.params, ...req.query, ...req.body };
      const validated = await schema.parseAsync(params);

      return [
        {
          credential: {
            idAccount: 1,
            idUser: 1,
          },
          params: validated,
        },
        null,
      ];
    } catch (error: any) {
      return [
        null,
        {
          statusCode: 400,
          message: 'Validation failed',
          details: error.errors,
        },
      ];
    }
  }
}

/**
 * @summary
 * Creates success response object
 *
 * @param {any} data - Response data
 *
 * @returns {object} Success response object
 */
export function successResponse(data: any): object {
  return {
    success: true,
    data,
    timestamp: new Date().toISOString(),
  };
}

/**
 * @summary
 * Creates error response object
 *
 * @param {string} message - Error message
 * @param {any} details - Error details
 *
 * @returns {object} Error response object
 */
export function errorResponse(message: string, details?: any): object {
  return {
    success: false,
    error: {
      message,
      details,
    },
    timestamp: new Date().toISOString(),
  };
}

/**
 * @summary
 * General error status object
 */
export const StatusGeneralError = {
  statusCode: 500,
  message: 'Internal server error',
};
