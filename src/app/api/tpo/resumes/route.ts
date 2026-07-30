import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import User from '@/models/User';
import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_for_local_dev';

export async function GET() {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get('token')?.value;
        if (!token) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

        const decoded = jwt.verify(token, JWT_SECRET) as any;
        if (decoded.role !== 'tpo') {
            return NextResponse.json({ success: false, error: 'Forbidden' }, { status: 403 });
        }

        await dbConnect();

        // Fetch all students who have pending skills awaiting review
        const studentsWithPending = await User.find({
            role: 'student',
            'pendingSkills.0': { $exists: true }
        }).select('name branch resumeUrl pendingSkills skills').sort({ updatedAt: -1 });

        return NextResponse.json({ success: true, count: studentsWithPending.length, data: studentsWithPending });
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
        if (decoded.role !== 'tpo') return NextResponse.json({ success: false, error: 'Forbidden' }, { status: 403 });

        await dbConnect();
        const body = await req.json();
        const { studentId, action } = body; // action is 'accept' or 'reject'

        const student = await User.findById(studentId);
        if (!student) return NextResponse.json({ success: false, error: 'Student not found' }, { status: 404 });

        if (action === 'accept') {
            // Move pending skills to verified skills
            student.skills = [...new Set([...student.skills, ...student.pendingSkills])];
        }

        // Clear pending queue either way
        student.pendingSkills = [];
        await student.save();

        return NextResponse.json({ success: true, message: `Pending skills ${action}ed` });
    } catch (error: any) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
