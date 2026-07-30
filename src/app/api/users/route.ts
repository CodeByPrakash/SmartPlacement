import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import User from '@/models/User';
import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_for_local_dev';

export async function GET(req: Request) {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get('token')?.value;
        if (!token) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

        const decoded = jwt.verify(token, JWT_SECRET) as any;
        if (decoded.role !== 'recruiter' && decoded.role !== 'tpo') {
            return NextResponse.json({ success: false, error: 'Forbidden' }, { status: 403 });
        }

        await dbConnect();

        // Parse query params to allow filtering
        const { searchParams } = new URL(req.url);
        const role = searchParams.get('role') || 'student';

        const query: any = { role };

        const branch = searchParams.get('branch');
        if (branch) query.branch = branch;

        const targetField = searchParams.get('targetField');
        if (targetField) query.targetField = targetField;

        const strongLanguage = searchParams.get('strongLanguage');
        if (strongLanguage) query.strongLanguage = strongLanguage;

        const users = await User.find(query).select('-passwordHash').sort({ createdAt: -1 });

        return NextResponse.json({ success: true, count: users.length, data: users });
    } catch (error: any) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
