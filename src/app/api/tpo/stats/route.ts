import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import User from '@/models/User';
import RoadmapCourse from '@/models/RoadmapCourse';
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

        // Aggregate Stats
        const totalStudents = await User.countDocuments({ role: 'student' });
        const studentsWithRoadmap = await RoadmapCourse.distinct('userId');
        const roadmapEngagement = studentsWithRoadmap.length;

        // Phase 13 Stats
        const studentsWithResume = await User.countDocuments({ role: 'student', resumeUrl: { $exists: true, $ne: null } });

        // Find sum of all verified skills
        const usersWithSkills = await User.find({ role: 'student', 'skills.0': { $exists: true } }).select('skills');
        const totalVerifiedSkills = usersWithSkills.reduce((sum, u) => sum + u.skills.length, 0);

        // Distribution by Branch
        const branchDistribution = await User.aggregate([
            { $match: { role: 'student' } },
            { $group: { _id: '$branch', count: { $sum: 1 } } }
        ]);

        // Top Target Fields
        const fieldDistribution = await User.aggregate([
            { $match: { role: 'student' } },
            { $group: { _id: '$targetField', count: { $sum: 1 } } },
            { $sort: { count: -1 } },
            { $limit: 3 }
        ]);

        return NextResponse.json({
            success: true,
            stats: {
                totalStudents,
                roadmapEngagement,
                averageScore: 78, // Still mocked for now as assessments aren't fully integrated into DB
                branchDistribution: branchDistribution.map(b => ({ name: b._id || 'Unassigned', count: b.count })),
                topFields: fieldDistribution.map(f => ({ name: f._id || 'General', count: f.count })),
                resumesUploaded: studentsWithResume,
                totalVerifiedSkills
            }
        });

    } catch (error: any) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
