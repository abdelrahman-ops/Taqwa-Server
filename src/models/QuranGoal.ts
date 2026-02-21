import mongoose, { Document, Schema } from 'mongoose';

export interface IQuranGoal extends Document {
  userId: mongoose.Types.ObjectId;
  targetCompletions: number; // How many times to complete the Quran (1, 2, 3, 4, etc.)
  totalPages: number; // Total pages in Quran (604)
  totalDays: number; // Days in Ramadan (30)
  dailyPages: number; // Calculated pages per day
  createdAt: Date;
  updatedAt: Date;
}

const quranGoalSchema = new Schema<IQuranGoal>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    targetCompletions: {
      type: Number,
      required: true,
      min: 1,
      default: 1,
    },
    totalPages: {
      type: Number,
      default: 604,
    },
    totalDays: {
      type: Number,
      default: 30,
    },
    dailyPages: {
      type: Number,
      default: 21, // ceil(604/30)
    },
  },
  { timestamps: true }
);

// Calculate daily pages before saving
quranGoalSchema.pre('save', function (next) {
  this.dailyPages = Math.ceil((this.totalPages * this.targetCompletions) / this.totalDays);
  next();
});

export default mongoose.model<IQuranGoal>('QuranGoal', quranGoalSchema);
