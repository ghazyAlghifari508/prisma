import { getCurrentUser } from '@/lib/auth';
import { errorResponse, successResponse, APIError } from '@/lib/api-utils';
import { NextRequest } from 'next/server';

export async function GET(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      throw new APIError(401, 'Unauthorized', 'UNAUTHORIZED');
    }

    return successResponse({
      user: {
        userId: user.userId,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    return errorResponse(error);
  }
}
