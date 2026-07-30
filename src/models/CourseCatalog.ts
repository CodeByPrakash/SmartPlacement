import mongoose from 'mongoose';

export interface ICourseCatalog extends mongoose.Document {
    title: string;
    provider: string;
    courseUrl: string;
    difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
    targetField: string[]; // e.g., 'Full Stack', 'Data Science'
    tags: string[]; // e.g., 'Python', 'React', 'DSA'
}

const CourseCatalogSchema = new mongoose.Schema<ICourseCatalog>({
    title: { type: String, required: true },
    provider: { type: String, required: true, default: 'GeeksForGeeks' },
    courseUrl: { type: String, required: true },
    difficulty: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], default: 'Beginner' },
    targetField: [{ type: String, required: true }],
    tags: [{ type: String }]
}, {
    timestamps: true,
});

export default mongoose.models.CourseCatalog || mongoose.model<ICourseCatalog>('CourseCatalog', CourseCatalogSchema);
