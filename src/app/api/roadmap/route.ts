import { NextResponse, NextRequest } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import RoadmapCourse from '@/models/RoadmapCourse';
import CourseCatalog from '@/models/CourseCatalog';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_for_local_dev';

const getUserFromCookie = async () => {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;
    if (!token) return null;

    try {
        const decoded = jwt.verify(token, JWT_SECRET) as any;
        return decoded.userId;
    } catch (err) {
        return null;
    }
};

const DEFAULT_GFG_CATALOG = [
    // Full Stack / SDE
    { title: 'GFG: Master Full Stack Web Development', targetField: ['Web Development', 'Full Stack'], difficulty: 'Intermediate', tags: ['React', 'Node.js', 'Web'], provider: 'GeeksForGeeks', courseUrl: 'https://practice.geeksforgeeks.org/courses/full-stack-node' },
    { title: 'GFG: Advanced React & Next.js', targetField: ['Web Development', 'Frontend'], difficulty: 'Advanced', tags: ['React', 'Next.js', 'Frontend'], provider: 'GeeksForGeeks', courseUrl: 'https://practice.geeksforgeeks.org/courses/advanced-react' },
    { title: 'GFG: Java Backend Development', targetField: ['Backend', 'Software Engineering'], difficulty: 'Intermediate', tags: ['Java', 'Spring Boot'], provider: 'GeeksForGeeks', courseUrl: 'https://practice.geeksforgeeks.org/courses/java-backend' },
    { title: 'GFG: Complete Data Structures and Algorithms', targetField: ['Software Engineering', 'Backend', 'Full Stack'], difficulty: 'Intermediate', tags: ['C++', 'Java', 'Python', 'DSA'], provider: 'GeeksForGeeks', courseUrl: 'https://practice.geeksforgeeks.org/courses/dsa-self-paced' },

    // Data Science / AI
    { title: 'GFG: Python for Data Science', targetField: ['Data Science', 'Machine Learning'], difficulty: 'Beginner', tags: ['Python', 'Data'], provider: 'GeeksForGeeks', courseUrl: 'https://practice.geeksforgeeks.org/courses/data-science-python' },
    { title: 'GFG: Machine Learning Boot Camp', targetField: ['Machine Learning', 'Data Science', 'AI'], difficulty: 'Intermediate', tags: ['Python', 'ML', 'AI'], provider: 'GeeksForGeeks', courseUrl: 'https://practice.geeksforgeeks.org/courses/machine-learning' },

    // Core / System
    { title: 'GFG: Core CS Subjects (OS, DBMS, CN)', targetField: ['Software Engineering', 'Core Engineering', 'Backend'], difficulty: 'Beginner', tags: ['Core', 'Theory', 'SQL'], provider: 'GeeksForGeeks', courseUrl: 'https://practice.geeksforgeeks.org/courses/gate-cs-it' },
    { title: 'GFG: System Design Mastery', targetField: ['Software Engineering', 'Backend', 'Architecture'], difficulty: 'Advanced', tags: ['System Design', 'Architecture'], provider: 'GeeksForGeeks', courseUrl: 'https://practice.geeksforgeeks.org/courses/system-design' },

    // Placement specific
    { title: 'GFG: Infosys & TCS Placement Prep', targetField: ['IT Services', 'Consulting'], difficulty: 'Beginner', tags: ['Aptitude', 'Basic Coding', 'Interview'], provider: 'GeeksForGeeks', courseUrl: 'https://practice.geeksforgeeks.org/courses/tcs-nqt-prep' },
    { title: 'GFG: Product Based Company Mock Interviews', targetField: ['Software Engineering', 'Data Science', 'Full Stack'], difficulty: 'Advanced', tags: ['Interview', 'Mock'], provider: 'GeeksForGeeks', courseUrl: 'https://practice.geeksforgeeks.org/courses/mock-interviews' },
];

export async function GET() {
    try {
        const userId = await getUserFromCookie();
        if (!userId) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

        await dbConnect();
        // Return roadmap for specific user
        const courses = await RoadmapCourse.find({ userId }).sort({ createdAt: 1 });
        return NextResponse.json({ success: true, count: courses.length, data: courses });
    } catch (error: any) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const userId = await getUserFromCookie();
        if (!userId) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });

        await dbConnect();
        const body = await req.json();
        const { branch, targetField, strongLanguage, weakSubject } = body;

        if (!targetField) {
            return NextResponse.json({ success: false, error: 'Target Field is required to generate a roadmap.' }, { status: 400 });
        }

        // Step 1: Auto-Seed DB if empty
        const catalogCount = await CourseCatalog.countDocuments();
        if (catalogCount === 0) {
            await CourseCatalog.insertMany(DEFAULT_GFG_CATALOG);
        }

        // Fetch complete Global Catalog
        const activeCatalog = await CourseCatalog.find({});

        // Step 2: Clear the previous roadmap for THIS user
        await RoadmapCourse.deleteMany({ userId });

        // Step 3: Dynamically filter DB catalog to find matching courses
        const matchingCourses = activeCatalog.filter(course => {
            const fieldMatch = course.targetField.some((f: string) => targetField.includes(f) || f.includes(targetField));
            const languageMatch = course.tags.some((t: string) => t.toLowerCase() === strongLanguage?.toLowerCase());
            const subjectMatch = course.tags.some((t: string) => t.toLowerCase().includes(weakSubject?.toLowerCase()));
            return fieldMatch || languageMatch || subjectMatch;
        });

        let selectedCourses = matchingCourses;
        if (selectedCourses.length < 3) {
            const fallbacks = activeCatalog.filter(c => c.tags.includes('DSA') || c.tags.includes('Interview'));
            selectedCourses = [...new Set([...selectedCourses, ...fallbacks])];
        }

        selectedCourses = selectedCourses.slice(0, 4);

        // Step 3: Map selection to IRoadmapCourse schema
        const newRoadmapData = selectedCourses.map((course, index) => {
            let status = 'Locked';
            let progress = 0;
            if (index === 0) {
                status = 'In Progress';
                progress = 15;
            } else if (index === 1) {
                status = 'Not Started';
            }

            return {
                week: `Week ${index * 2 + 1}-${index * 2 + 2}`,
                title: course.title,
                status,
                modules: [`Introduction to ${course.tags[0] || 'Basics'}`, `Core Concepts in ${course.targetField[0]}`, `Practice Exercises & Real world implementation with DB`],
                progress,
                provider: course.provider,
                courseUrl: course.courseUrl,
                targetField: course.targetField,
                difficulty: course.difficulty,
                tags: course.tags,
                userId // Associate with logged in user
            };
        });

        const courses = await RoadmapCourse.insertMany(newRoadmapData);

        return NextResponse.json({ success: true, count: courses.length, data: courses, message: 'Personalized Roadmap Generated' });
    } catch (error: any) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
