import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { ApiResponse, PostWithAuthor } from '@/types';

export async function GET() {
  try {
    const posts = await prisma.post.findMany({
      include: { author: true },
      orderBy: { createdAt: 'desc' },
    });

    const response: ApiResponse<PostWithAuthor[]> = {
      data: posts,
      message: 'Posts retrieved successfully',
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Error fetching posts:', error);
    
    const response: ApiResponse<null> = {
      error: 'Failed to fetch posts',
    };

    return NextResponse.json(response, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { title, content, authorId } = await request.json();

    if (!title || !authorId) {
      const response: ApiResponse<null> = {
        error: 'Title and authorId are required',
      };
      return NextResponse.json(response, { status: 400 });
    }

    const post = await prisma.post.create({
      data: {
        title,
        content,
        authorId,
      },
      include: { author: true },
    });

    const response: ApiResponse<PostWithAuthor> = {
      data: post,
      message: 'Post created successfully',
    };

    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    console.error('Error creating post:', error);
    
    const response: ApiResponse<null> = {
      error: 'Failed to create post',
    };

    return NextResponse.json(response, { status: 500 });
  }
}