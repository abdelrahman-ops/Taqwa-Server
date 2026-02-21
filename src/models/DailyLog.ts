import mongoose, { Document, Schema } from 'mongoose';

export interface IExtra {
  id: string;
  description: string;
  completed: boolean;
}

export interface IDailyLog extends Document {
  userId: mongoose.Types.ObjectId;
  date: string; // YYYY-MM-DD format
  dayNumber: number; // Day 1-30 of Ramadan

  // Fasting
  fasting: {
    completed: boolean;
    preDawnMeal: boolean; // Suhoor
    notes: string;
  };

  // Prayers (5 daily)
  prayers: {
    fajr: boolean;
    dhuhr: boolean;
    asr: boolean;
    maghrib: boolean;
    isha: boolean;
    taraweeh: boolean;
  };

  // Quran reading
  quran: {
    pagesRead: number;
    targetPages: number;
    fromPage: number;
    toPage: number;
    completed: boolean;
  };

  // Azkar
  azkar: {
    morning: boolean;
    evening: boolean;
  };

  // Extra good deeds
  extras: IExtra[];

  createdAt: Date;
  updatedAt: Date;
}

const dailyLogSchema = new Schema<IDailyLog>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    date: {
      type: String,
      required: true,
    },
    dayNumber: {
      type: Number,
      required: true,
      min: 1,
      max: 30,
    },
    fasting: {
      completed: { type: Boolean, default: false },
      preDawnMeal: { type: Boolean, default: false },
      notes: { type: String, default: '' },
    },
    prayers: {
      fajr: { type: Boolean, default: false },
      dhuhr: { type: Boolean, default: false },
      asr: { type: Boolean, default: false },
      maghrib: { type: Boolean, default: false },
      isha: { type: Boolean, default: false },
      taraweeh: { type: Boolean, default: false },
    },
    quran: {
      pagesRead: { type: Number, default: 0 },
      targetPages: { type: Number, default: 20 },
      fromPage: { type: Number, default: 1 },
      toPage: { type: Number, default: 20 },
      completed: { type: Boolean, default: false },
    },
    azkar: {
      morning: { type: Boolean, default: false },
      evening: { type: Boolean, default: false },
    },
    extras: [
      {
        id: String,
        description: String,
        completed: { type: Boolean, default: false },
      },
    ],
  },
  { timestamps: true }
);

// Compound index: one log per user per day
dailyLogSchema.index({ userId: 1, date: 1 }, { unique: true });

export default mongoose.model<IDailyLog>('DailyLog', dailyLogSchema);
