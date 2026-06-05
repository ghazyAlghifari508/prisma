import { prisma } from '@/lib/prisma';
import { AddProjectMemberSchema } from '@/lib/validations';
import { getCurrentUser } from '@/lib/auth';
import { errorResponse, successResponse, validateRequest, APIError } from '@/lib/api-utils';
import { NextRequest } from 'next/server';

async function checkProjectAccess(
  projectId: string,
  userId: string,
  requiredRole: 'director' = 'director'
) {
  const membership = await prisma.projectMember.findFirst({
    where: {
      projectId,
      userId,
    },
  });

  if (!membership || membership.role !== requiredRole) {
    throw new APIError(403, 'Access denied', 'FORBIDDEN');
  }

  return membership;
}

export async function GET(req: NextRequest, { params }: { params: { projectId: string } }) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      throw new APIError(401, 'Unauthorized', 'UNAUTHORIZED');
    }

    // Check if user is member of project
    const membership = await prisma.projectMember.findFirst({
      where: {
        projectId: params.projectId,
        userId: user.userId,
      },
    });

    if (!membership) {
      throw new APIError(403, 'Access denied', 'FORBIDDEN');
    }

    const members = await prisma.projectMember.findMany({
      where: { projectId: params.projectId },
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
    });

    return successResponse(members);
  } catch (error) {
    return errorResponse(error);
  }
}

export async function POST(req: NextRequest, { params }: { params: { projectId: string } }) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      throw new APIError(401, 'Unauthorized', 'UNAUTHORIZED');
    }

    await checkProjectAccess(params.projectId, user.userId, 'director');

    const body = await req.json();
    const validatedData = validateRequest(body, AddProjectMemberSchema);

    // Check if user already added
    const existingMember = await prisma.projectMember.findFirst({
      where: {
        projectId: params.projectId,
        userId: validatedData.userId,
      },
    });

    if (existingMember) {
      throw new APIError(409, 'User already added to project', 'MEMBER_EXISTS');
    }

    const member = await prisma.projectMember.create({
      data: {
        projectId: params.projectId,
        userId: validatedData.userId,
        role: validatedData.role,
      },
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
    });

    // Log activity
    await prisma.activity.create({
      data: {
        userId: user.userId,
        projectId: params.projectId,
        action: 'added_member',
        details: `Added ${member.user.name} as ${validatedData.role}`,
      },
    });

    return successResponse(member, 201);
  } catch (error) {
    return errorResponse(error);
  }
}
