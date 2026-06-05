import { prisma } from '@/lib/prisma';
import { CreateCommentSchema } from '@/lib/validations';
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
    const validatedData = validateRequest(body, CreateCommentSchema);

    const comment = await prisma.comment.create({
      data: {
        projectId: params.projectId,
        userId: user.userId,
        ...validatedData,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            avatar: true,
          },
        },
      },
    });

    // Log activity
    await prisma.activity.create({
      data: {
        userId: user.userId,
        projectId: params.projectId,
        action: 'added_comment',
        details: 'Added a new comment',
      },
    });

    return successResponse(comment, 201);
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

    const comments = await prisma.comment.findMany({
      where: { projectId: params.projectId },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            avatar: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return successResponse(comments);
  } catch (error) {
    return errorResponse(error);
  }
}
