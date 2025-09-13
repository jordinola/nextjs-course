import { prisma } from "@/app/libs/prisma";
import { NextResponse } from "next/server";


export const GET = async (request, { params }) => {
    const { id } = await params;
    const post = await prisma.post.findUnique({
        where: {
            id: parseInt(id)
        }
    })

    return NextResponse.json(post);
}

export const PUT = async (request, { params }) => {
    const { id } = await params;
    const payload = await request.json();
    const postUpdate = await prisma.post.update({
        where: {
            id: parseInt(id)
        },
        data: {
            ...payload
        }
    })
    return NextResponse.json(postUpdate);
}

export const DELETE = async ({ params }) => {
    const { id } = await params;
    try {
        const postDelete = await prisma.post.delete({
            where: {
                id: parseInt(id)
            }
        })

        return NextResponse.json(postDelete);
    } catch (e) {
        NextResponse.json({
            message: 'Error ' + e
        });
    }
}