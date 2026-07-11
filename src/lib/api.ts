import { NextResponse } from 'next/server';
import { ZodError } from 'zod';
import { logError } from '@/lib/logger';

export type ApiErrorCode =
  | 'BAD_REQUEST'
  | 'UNAUTHORIZED'
  | 'FORBIDDEN'
  | 'NOT_FOUND'
  | 'VALIDATION_ERROR'
  | 'RATE_LIMITED'
  | 'SERVICE_UNAVAILABLE'
  | 'INTERNAL_ERROR';

export class ApiError extends Error {
  status: number;
  code: ApiErrorCode;
  details?: unknown;

  constructor(message: string, status = 500, code: ApiErrorCode = 'INTERNAL_ERROR', details?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export function jsonResponse(data: unknown, status = 200) {
  return NextResponse.json({ success: true, data }, { status, headers: { 'Cache-Control': 'no-store' } });
}

export function errorResponse(message = 'Something went wrong', status = 500, code: ApiErrorCode = 'INTERNAL_ERROR', details?: unknown) {
  return NextResponse.json(
    { success: false, error: message, code, ...(details ? { details } : {}) },
    { status, headers: { 'Cache-Control': 'no-store' } },
  );
}

export function handleApiError(error: unknown, context = 'API request') {
  if (error instanceof ApiError) {
    if (error.status >= 500) logError(context, error);
    return errorResponse(error.message, error.status, error.code, error.details);
  }

  if (error instanceof ZodError) {
    return errorResponse('Invalid request payload', 400, 'VALIDATION_ERROR', error.flatten().fieldErrors);
  }

  logError(context, error);
  return errorResponse('Something went wrong. Please try again later.', 500, 'INTERNAL_ERROR');
}

export async function withApiHandler(handler: () => Promise<Response>, context?: string) {
  try {
    return await handler();
  } catch (error) {
    return handleApiError(error, context);
  }
}
