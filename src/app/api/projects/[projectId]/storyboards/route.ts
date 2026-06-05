import { prisma } from '@/lib/prisma';
import { CreateStoryboardSchema } from '@/lib/validations';
import { getCurrentUser } from '@/lib/auth';
import { errorResponse, successResponse, validateRequest, APIError } from '@/lib/api-utils';
import { NextRequest } from 'next/server';

async function checkProjectAccess(projectId: string, userId: string) {
  const membership = await prisma.projectMember.findFirst({
    where: {
      projectId,
      userId,
    },
  });

  if (!membership) {
    throw new APIError(403, 'Access denied', 'FORBIDDEN');
  }

  return membership;
}

export async function POST(req: NextRequest, { params }: { params: { projectId: string } }) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      throw new APIError(401, 'Unauthorized', 'UNAUTHORIZED');
    }

    await checkProjectAccess(params.projectId, user.userId);

    const body = await req.json();
    const validatedData = validateRequest(body, CreateStoryboardSchema);

    const storyboard = await prisma.storyboard.create({
      data: {
        projectId: params.projectId,
        ...validatedData,
      },
    });

    // Log activity
    await prisma.activity.create({
      data: {
        userId: user.userId,
        projectId: params.projectId,
        action: 'added_storyboard',
        details: `Added storyboard "${validatedData.title}"`,
      },
    });

    return successResponse(storyboard, 201);
  } catch (error) {
    return errorResponse(error);
  }
}

export async function GET(req: NextRequest, { params }: { params: { projectId: string } }) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      throw new APIError(401, 'Unauthorized', 'UNAUTHORIZED');
    }

    await checkProjectAccess(params.projectId, user.userId);

    const storyboards = await prisma.storyboard.findMany({
      where: { projectId: params.projectId },
      orderBy: { order: 'asc' },
    });

    return successResponse(storyboards);
  } catch (error) {
    return errorResponse(error);
  }
}
