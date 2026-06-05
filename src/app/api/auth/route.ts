import { prisma } from '@/lib/prisma';
import { RegisterSchema, LoginSchema } from '@/lib/validations';
import { signToken, setAuthToken } from '@/lib/auth';
import { errorResponse, successResponse, validateRequest, APIError } from '@/lib/api-utils';
import bcryptjs from 'bcryptjs';
import { NextRequest } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const action = req.nextUrl.searchParams.get('action');

    if (action === 'register') {
      // Validate input
      const validatedData = validateRequest(body, RegisterSchema);

      // Check if user already exists
      const existingUser = await prisma.user.findUnique({
        where: { email: validatedData.email },
      });

      if (existingUser) {
        throw new APIError(409, 'Email already registered', 'USER_EXISTS');
      }

      // Hash password
      const hashedPassword = await bcryptjs.hash(validatedData.password, 10);

      // Create user
      const user = await prisma.user.create({
        data: {
          email: validatedData.email,
          password: hashedPassword,
          name: validatedData.name,
        },
      });

      // Generate token
      const token = await signToken({
        userId: user.id,
        email: user.email,
        role: user.role,
      });

      // Set cookie
      await setAuthToken(token);

      return successResponse(
        {
          user: {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
          },
          token,
        },
        201
      );
    } else if (action === 'login') {
      // Validate input
      const validatedData = validateRequest(body, LoginSchema);

      // Find user
      const user = await prisma.user.findUnique({
        where: { email: validatedData.email },
      });

      if (!user) {
        throw new APIError(401, 'Invalid email or password', 'INVALID_CREDENTIALS');
      }

      // Verify password
      const isPasswordValid = await bcryptjs.compare(validatedData.password, user.password);

      if (!isPasswordValid) {
        throw new APIError(401, 'Invalid email or password', 'INVALID_CREDENTIALS');
      }

      // Generate token
      const token = await signToken({
        userId: user.id,
        email: user.email,
        role: user.role,
      });

      // Set cookie
      await setAuthToken(token);

      return successResponse({
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        },
        token,
      });
    } else {
      throw new APIError(400, 'Invalid action', 'INVALID_ACTION');
    }
  } catch (error) {
    return errorResponse(error);
  }
}
