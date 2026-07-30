import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import dbConnect from '@/lib/dbConnect';
import User from '@/models/User';

import { cookies } from 'next/headers';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_for_local_dev';

export async function GET(req: Request) {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get('token')?.value;

        if (!token) {
            return NextResponse.json({ success: false, authenticated: false }, { status: 401 });
        }

        const decoded = jwt.verify(token, JWT_SECRET) as any;

        await dbConnect();
        const user = await User.findById(decoded.userId).select('-passwordHash');

        if (!user) {
            return NextResponse.json({ success: false, authenticated: false }, { status: 401 });
        }

        return NextResponse.json({
            success: true,
            authenticated: true,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                branch: user.branch,
                targetField: user.targetField,
                strongLanguage: user.strongLanguage,
                weakSubject: user.weakSubject
            }
        });
    } catch (error: any) {
        return NextResponse.json({ success: false, authenticated: false, error: 'Invalid token' }, { status: 401 });
    }
}

export async function PUT(req: Request) {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get('token')?.value;
        if (!token) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

        const decoded = jwt.verify(token, JWT_SECRET) as any;

        const body = await req.json();
        const { name, branch, targetField, strongLanguage, weakSubject } = body;

        await dbConnect();

        // Update User Record
        const updatedUser = await User.findByIdAndUpdate(
            decoded.userId,
            { name, branch, targetField, strongLanguage, weakSubject },
            { new: true, runValidators: true }
        ).select('-passwordHash');

        if (!updatedUser) {
            return NextResponse.json({ success: false, error: 'User not found' }, { status: 404 });
        }

        // Mint a new token with updated details
        const newToken = jwt.sign(
            { userId: updatedUser._id, role: updatedUser.role, email: updatedUser.email },
            JWT_SECRET,
            { expiresIn: '7d' }
        );

        const res = NextResponse.json({
            success: true,
            user: {
                id: updatedUser._id,
                name: updatedUser.name,
                email: updatedUser.email,
                role: updatedUser.role,
                branch: updatedUser.branch,
                targetField: updatedUser.targetField,
                strongLanguage: updatedUser.strongLanguage,
                weakSubject: updatedUser.weakSubject
            }
        });

        res.cookies.set('token', newToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60,
            path: '/'
        });

        return res;

    } catch (err: any) {
        return NextResponse.json({ success: false, error: err.message }, { status: 500 });
    }
}
