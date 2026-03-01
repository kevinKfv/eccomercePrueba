import { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger';
import * as Sentry from '@sentry/node';

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
    // Determine if it's an expected or operational error vs a bug
    const statusCode = err.statusCode || err.status || 500;
    const isExpected = statusCode < 500;

    // Log the error
    if (isExpected) {
        logger.warn({ err, req: { method: req.method, url: req.url } }, err.message);
    } else {
        logger.error({ err, req: { method: req.method, url: req.url } }, err.message);
        // Send to Sentry if configured
        Sentry.captureException(err);
    }

    // Don't leak stack traces to the user in production
    const response: any = {
        error: isExpected ? err.message : 'Internal Server Error',
    };

    if (process.env.NODE_ENV !== 'production' && !isExpected) {
        response.stack = err.stack;
    }

    res.status(statusCode).json(response);
};
