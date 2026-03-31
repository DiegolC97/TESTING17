import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { ApiResponse, UserWithPosts } from '@/types';

export async function GET() {
  try {
    const users = await prisma.user.findMany({
      include: { posts: true },
      orderBy: { createdAt: 'desc' },
    });

    const response: ApiResponse<UserWithPosts[]> = {
      data: users,
      message: 'Users retrieved successfully',
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Error fetching users:', error);
    
    const response: ApiResponse<null> = {
      error: 'Failed to fetch users',
    };

    return NextResponse.json(response, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { email, name } = await request.json();

    if (!email) {
      const response: ApiResponse<null> = {
        error: 'Email is required',
      };
      return NextResponse.json(response, { status: 400 });
    }

    const user = await prisma.user.create({
      data: {
        email,
        name,
      },
      include: { posts: true },
    });

    const response: ApiResponse<UserWithPosts> = {
      data: user,
      message: 'User created successfully',
    };

    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    console.error('Error creating user:', error);
    
    const response: ApiResponse<null> = {
      error: 'Failed to create user',
    };

    return NextResponse.json(response, { status: 500 });
  }
}