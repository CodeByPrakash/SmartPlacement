import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import CourseCatalog from '@/models/CourseCatalog';
import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';

export const dynamic = 'force-dynamic';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_for_local_dev';

export async function GET() {
    try {
        await dbConnect();
        const courses = await CourseCatalog.find({}).sort({ createdAt: -1 });
        return NextResponse.json({ success: true, count: courses.length, data: courses });
    } catch (error: any) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get('token')?.value;
        if (!token) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

        const decoded = jwt.verify(token, JWT_SECRET) as any;
        if (decoded.role !== 'tpo') {
            return NextResponse.json({ success: false, error: 'Forbidden: TPO access required' }, { status: 403 });
        }

        await dbConnect();
        const body = await req.json();

        const course = await CourseCatalog.create(body);
        return NextResponse.json({ success: true, data: course }, { status: 201 });
    } catch (error: any) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
