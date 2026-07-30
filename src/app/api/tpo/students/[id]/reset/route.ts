import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import User from '@/models/User';
import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_for_local_dev';

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get('token')?.value;
        if (!token) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

        const decoded = jwt.verify(token, JWT_SECRET) as any;
        if (decoded.role !== 'tpo') {
            return NextResponse.json({ success: false, error: 'Forbidden: TPO access required' }, { status: 403 });
        }

        await dbConnect();
        const { id } = await params;
        const body = await req.json();
        const { newPassword } = body;

        if (!newPassword || newPassword.length < 6) {
            return NextResponse.json({ success: false, error: 'Password must be at least 6 characters long.' }, { status: 400 });
        }

        const student = await User.findById(id);
        if (!student) {
            return NextResponse.json({ success: false, error: 'Student not found.' }, { status: 404 });
        }

        // Hash new password and save
        const salt = await bcrypt.genSalt(10);
        student.passwordHash = await bcrypt.hash(newPassword, salt);
        await student.save();

        return NextResponse.json({ success: true, message: 'Student password successfully reset.' });
    } catch (error: any) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
