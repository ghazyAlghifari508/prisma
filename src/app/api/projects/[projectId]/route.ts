import { prisma } from '@/lib/prisma';
import { UpdateProjectSchema } from '@/lib/validations';
import { getCurrentUser } from '@/lib/auth';
import { errorResponse, successResponse, validateRequest, APIError } from '@/lib/api-utils';
import { NextRequest } from 'next/server';

async function checkProjectAccess(
  projectId: string,
  userId: string,
  requiredRole: 'viewer' | 'editor' | 'director' = 'viewer'
) {
  const membership = await prisma.projectMember.findFirst({
    where: {
      projectId,
      userId,
    },
  });

  if (!membership) {
    throw new APIError(403, 'Access denied', 'FORBIDDEN');
  }

  const roleHierarchy: Record<string, number> = {
    viewer: 1,
    editor: 2,
    director: 3,
  };

  if (roleHierarchy[membership.role] < roleHierarchy[requiredRole]) {
    throw new APIError(403, 'Insufficient permissions', 'INSUFFICIENT_PERMISSIONS');
  }

  return membership;
}

export async function GET(req: NextRequest, { params }: { params: { projectId: string } }) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      throw new APIError(401, 'Unauthorized', 'UNAUTHORIZED');
    }

    await checkProjectAccess(params.projectId, user.userId, 'viewer');

    const project = await prisma.project.findUnique({
      where: { id: params.projectId },
      include: {
        members: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
                avatar: true,
              },
            },
          },
        },
        storyboards: {
          orderBy: { order: 'asc' },
        },
        comments: {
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
        },
        feedback: {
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
        },
        activities: {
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
          take: 20,
        },
      },
    });

    if (!project) {
      throw new APIError(404, 'Project not found', 'NOT_FOUND');
    }

    return successResponse(project);
  } catch (error) {
    return errorResponse(error);
  }
}

export async function PUT(req: NextRequest, { params }: { params: { projectId: string } }) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      throw new APIError(401, 'Unauthorized', 'UNAUTHORIZED');
    }

    await checkProjectAccess(params.projectId, user.userId, 'editor');

    const body = await req.json();
    const validatedData = validateRequest(body, UpdateProjectSchema);

    const project = await prisma.project.update({
      where: { id: params.projectId },
      data: validatedData,
      include: {
        members: true,
      },
    });

    // Log activity
    await prisma.activity.create({
      data: {
        userId: user.userId,
        projectId: params.projectId,
        action: 'updated_project',
        details: 'Updated project details',
      },
    });

    return successResponse(project);
  } catch (error) {
    return errorResponse(error);
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { projectId: string } }) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      throw new APIError(401, 'Unauthorized', 'UNAUTHORIZED');
    }

    await checkProjectAccess(params.projectId, user.userId, 'director');

    await prisma.project.delete({
      where: { id: params.projectId },
    });

    return successResponse({
      message: 'Project deleted successfully',
    });
  } catch (error) {
    return errorResponse(error);
  }
}
