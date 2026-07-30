import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import dbConnect from '@/lib/dbConnect';
import User from '@/models/User';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_for_local_dev';

export async function POST(req: Request) {
    try {
        await dbConnect();
        const { name, email, password, role, branch, targetField, strongLanguage, weakSubject } = await req.json();

        if (!name || !email || !password) {
            return NextResponse.json({ success: false, error: 'Name, email, and password are required.' }, { status: 400 });
        }

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return NextResponse.json({ success: false, error: 'Email is already registered.' }, { status: 400 });
        }

        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        const user = await User.create({
            name,
            email,
            passwordHash,
            role: role || 'student', // default for now if unspecified
            branch,
            targetField,
            strongLanguage,
            weakSubject
        });

        // Create JWT
        const token = jwt.sign(
            { userId: user._id, role: user.role, email: user.email },
            JWT_SECRET,
            { expiresIn: '7d' }
        );

        const res = NextResponse.json({ success: true, user: { id: user._id, name, email, role: user.role } });

        // Set cookie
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
