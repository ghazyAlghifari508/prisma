import { prisma } from '@/lib/prisma';
import { CreateProjectSchema } from '@/lib/validations';
import { getCurrentUser } from '@/lib/auth';
import { errorResponse, successResponse, validateRequest, APIError } from '@/lib/api-utils';
import { NextRequest } from 'next/server';

export async function GET(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      throw new APIError(401, 'Unauthorized', 'UNAUTHORIZED');
    }

    const projects = await prisma.project.findMany({
      where: {
        members: {
          some: {
            userId: user.userId,
          },
        },
      },
      include: {
        members: true,
        _count: {
          select: {
            storyboards: true,
            comments: true,
            feedback: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return successResponse(projects);
  } catch (error) {
    return errorResponse(error);
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      throw new APIError(401, 'Unauthorized', 'UNAUTHORIZED');
    }

    const body = await req.json();
    const validatedData = validateRequest(body, CreateProjectSchema);

    const project = await prisma.project.create({
      data: {
        title: validatedData.title,
        description: validatedData.description,
        status: validatedData.status,
        thumbnail: validatedData.thumbnail,
        members: {
          create: {
            userId: user.userId,
            role: 'director',
          },
        },
      },
      include: {
        members: true,
      },
    });

    // Log activity
    await prisma.activity.create({
      data: {
        userId: user.userId,
        projectId: project.id,
        action: 'created_project',
        details: `Created project "${validatedData.title}"`,
      },
    });

    return successResponse(project, 201);
  } catch (error) {
    return errorResponse(error);
  }
}
