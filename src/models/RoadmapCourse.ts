import mongoose from 'mongoose';

export interface IRoadmapCourse extends mongoose.Document {
    week: string;
    title: string;
    status: 'In Progress' | 'Not Started' | 'Locked' | 'Completed';
    modules: string[];
    progress: number;
    courseUrl?: string;
    provider: string; // e.g. 'GeeksForGeeks'
    targetField: string[]; // e.g., 'Full Stack', 'Data Science', 'Core Engineering'
    difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
    tags: string[]; // Languages or subjects, e.g. ['Python', 'Java', 'SQL']
    userId?: mongoose.Types.ObjectId;
}

const RoadmapCourseSchema = new mongoose.Schema<IRoadmapCourse>({
    week: { type: String, required: true },
    title: { type: String, required: true },
    status: {
        type: String,
        enum: ['In Progress', 'Not Started', 'Locked', 'Completed'],
        default: 'Not Started'
    },
    modules: [{ type: String }],
    progress: { type: Number, default: 0, min: 0, max: 100 },
    courseUrl: { type: String },
    provider: { type: String, default: 'GeeksForGeeks' },
    targetField: [{ type: String, required: true }],
    difficulty: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], default: 'Beginner' },
    tags: [{ type: String }],
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, {
    timestamps: true,
});

export default mongoose.models.RoadmapCourse || mongoose.model<IRoadmapCourse>('RoadmapCourse', RoadmapCourseSchema);
