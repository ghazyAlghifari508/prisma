import { clearAuthToken } from '@/lib/auth';
import { successResponse } from '@/lib/api-utils';

export async function POST() {
  await clearAuthToken();

  return successResponse({
    message: 'Logged out successfully',
  });
}
