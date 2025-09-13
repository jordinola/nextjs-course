import { prisma } from '@/app/libs/prisma';
import { NextResponse } from 'next/server';

export const GET = async () => {
    const posts = await prisma.post.findMany();
    return NextResponse.json(posts);
}

export const POST = async (request) => {
    const payload = await request.json();
    const post = await prisma.post.create({
        data: {
            title: payload.title,
            description: payload.description
        }
    })
    return NextResponse.json(post);
}