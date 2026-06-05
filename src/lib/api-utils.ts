import { NextResponse } from 'next/server';

export class APIError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public code?: string
  ) {
    super(message);
    this.name = 'APIError';
  }
}

export function successResponse<T>(data: T, statusCode = 200) {
  return NextResponse.json(
    {
      success: true,
      data,
    },
    { status: statusCode }
  );
}

export function errorResponse(error: unknown) {
  if (error instanceof APIError) {
    return NextResponse.json(
      {
        success: false,
        error: {
          message: error.message,
          code: error.code,
        },
      },
      { status: error.statusCode }
    );
  }

  const message = error instanceof Error ? error.message : 'Internal server error';
  return NextResponse.json(
    {
      success: false,
      error: {
        message,
      },
    },
    { status: 500 }
  );
}

export function validateRequest(data: unknown, schema: any) {
  try {
    return schema.parse(data);
  } catch (error: any) {
    throw new APIError(400, error.errors[0]?.message || 'Validation error', 'VALIDATION_ERROR');
  }
}
