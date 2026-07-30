import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import CourseCatalog from '@/models/CourseCatalog';
import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_for_local_dev';

const verifyTPO = async () => {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;
    if (!token) return false;
    try {
        const decoded = jwt.verify(token, JWT_SECRET) as any;
        return decoded.role === 'tpo';
    } catch {
        return false;
    }
};

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        if (!(await verifyTPO())) {
            return NextResponse.json({ success: false, error: 'Forbidden: TPO access required' }, { status: 403 });
        }

        await dbConnect();
        const body = await req.json();
        const { id } = await params;

        const course = await CourseCatalog.findByIdAndUpdate(id, body, { new: true, runValidators: true });
        if (!course) return NextResponse.json({ success: false, error: 'Course not found' }, { status: 404 });

        return NextResponse.json({ success: true, data: course });
    } catch (error: any) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        if (!(await verifyTPO())) {
            return NextResponse.json({ success: false, error: 'Forbidden: TPO access required' }, { status: 403 });
        }

        await dbConnect();
        const { id } = await params;

        const course = await CourseCatalog.findByIdAndDelete(id);
        if (!course) return NextResponse.json({ success: false, error: 'Course not found' }, { status: 404 });

        return NextResponse.json({ success: true, data: {} });
    } catch (error: any) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
