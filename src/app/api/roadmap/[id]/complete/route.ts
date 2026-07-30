import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import RoadmapCourse from '@/models/RoadmapCourse';
import User from '@/models/User';
import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_for_local_dev';

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get('token')?.value;
        if (!token) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

        const decoded = jwt.verify(token, JWT_SECRET) as any;
        const userId = decoded.userId;

        await dbConnect();
        const { id } = await params;

        // Find the course validating ownership
        const course = await RoadmapCourse.findOne({ _id: id, userId });
        if (!course) {
            return NextResponse.json({ success: false, error: 'Course not found or unauthorized' }, { status: 404 });
        }

        // Mark as completed
        course.status = 'Completed';
        course.progress = 100;
        await course.save();

        // Verify course skills and add them to the User profile
        const skillsToAward = course.tags || [];
        if (skillsToAward.length > 0) {
            await User.findByIdAndUpdate(userId, {
                $addToSet: { skills: { $each: skillsToAward } }
            });
        }

        return NextResponse.json({
            success: true,
            message: 'Course marked as completed and skills updated',
            awardedSkills: skillsToAward
        });

    } catch (error: any) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
