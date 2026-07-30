import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import User from '@/models/User';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_for_local_dev';

export async function POST(req: Request) {
    try {
        await dbConnect();
        const { role } = await req.json();

        if (!['tpo', 'recruiter', 'student'].includes(role)) {
            return NextResponse.json({ success: false, error: 'Invalid role' }, { status: 400 });
        }

        const email = `mock_${role}@example.com`;

        let user = await User.findOne({ email });

        if (!user) {
            user = await User.create({
                name: `Demo ${role.charAt(0).toUpperCase() + role.slice(1)}`,
                email,
                passwordHash: 'mock_bypass_hash',
                role,
                branch: 'Computer Science',
                targetField: 'Full Stack',
                strongLanguage: 'JavaScript',
                weakSubject: 'System Design',
                skills: ['React', 'Node.js']
            });
        }

        const token = jwt.sign(
            { userId: user._id, role: user.role, email: user.email },
            JWT_SECRET,
            { expiresIn: '7d' }
        );

        const res = NextResponse.json({ success: true, user: { id: user._id, name: user.name, email: user.email, role: user.role } });

        res.cookies.set('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60,
            path: '/'
        });

        return res;
    } catch (error: any) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
