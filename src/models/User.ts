import mongoose from 'mongoose';

export interface IUser extends mongoose.Document {
    name: string;
    email: string;
    passwordHash: string;
    role: 'student' | 'tpo' | 'recruiter';
    branch?: string;
    targetField?: string;
    strongLanguage?: string;
    weakSubject?: string;
    resumeUrl?: string;
    skills: string[];
    pendingSkills: string[];
}

const UserSchema = new mongoose.Schema<IUser>({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['student', 'tpo', 'recruiter'], default: 'student' },
    branch: { type: String },
    targetField: { type: String },
    strongLanguage: { type: String },
    weakSubject: { type: String },

    // Phase 13 - Skill Verification
    resumeUrl: { type: String },
    skills: [{ type: String }],
    pendingSkills: [{ type: String }],
}, {
    timestamps: true,
});

export default mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
