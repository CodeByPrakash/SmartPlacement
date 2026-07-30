import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import User from '@/models/User';
import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_for_local_dev';

export async function POST(req: Request) {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get('token')?.value;
        if (!token) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

        const decoded = jwt.verify(token, JWT_SECRET) as any;
        const userId = decoded.userId;

        await dbConnect();

        const body = await req.formData();
        const resumeFile = body.get('resume') as File;

        if (!resumeFile) {
            return NextResponse.json({ success: false, error: 'Resume file missing' }, { status: 400 });
        }

        // SIMULATED RESUME PARSING LOGIC 
        // In a real application, you would pass this file to an AI extraction API (OpenAI/AWS Textract)
        // For this demonstration, we map a random subset of common tech stack keywords
        const possibleSkills = ['React', 'Node.js', 'Python', 'Java', 'C++', 'AWS', 'Docker', 'MongoDB', 'SQL', 'System Design', 'Git'];
        const extractedSkills = possibleSkills.filter(() => Math.random() > 0.5).slice(0, 5);

        if (extractedSkills.length === 0) extractedSkills.push('General Programming');

        // MOCK FILE UPLOAD URL
        const mockResumeUrl = `https://storage.mockplatform.com/resumes/${userId}-${Date.now()}.pdf`;

        // Add extracted skills to the user's "pendingSkills" array for TPO review
        const updatedUser = await User.findByIdAndUpdate(userId, {
            resumeUrl: mockResumeUrl,
            $addToSet: { pendingSkills: { $each: extractedSkills } }
        }, { new: true });

        return NextResponse.json({
            success: true,
            message: 'Resume parsed successfully. Skills sent to TPO for review.',
            extractedSkills,
            resumeUrl: mockResumeUrl
        });

    } catch (error: any) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
