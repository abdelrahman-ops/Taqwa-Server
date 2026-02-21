import { Router, Response } from 'express';
import DailyLog from '../models/DailyLog';
import { auth, AuthRequest } from '../middleware/auth';

const router = Router();

// Get statistics/summary — MUST be before /:date to avoid being captured as a date param
router.get('/stats/summary', auth, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const logs = await DailyLog.find({ userId: req.userId });

    const stats = {
      totalDaysTracked: logs.length,
      fastingDays: logs.filter((l) => l.fasting.completed).length,
      totalPrayers: logs.reduce((sum, l) => {
        const p = l.prayers;
        return sum + [p.fajr, p.dhuhr, p.asr, p.maghrib, p.isha, p.taraweeh].filter(Boolean).length;
      }, 0),
      totalQuranPages: logs.reduce((sum, l) => sum + l.quran.pagesRead, 0),
      morningAzkar: logs.filter((l) => l.azkar.morning).length,
      eveningAzkar: logs.filter((l) => l.azkar.evening).length,
      totalExtras: logs.reduce((sum, l) => sum + l.extras.filter((e) => e.completed).length, 0),
    };

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get all daily logs for the user
router.get('/', auth, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const logs = await DailyLog.find({ userId: req.userId }).sort({ date: 1 });
    res.json(logs);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get daily log for a specific date
router.get('/:date', auth, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { date } = req.params;
    let log = await DailyLog.findOne({ userId: req.userId, date });

    if (!log) {
      res.json(null);
      return;
    }

    res.json(log);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Create or update daily log
router.put('/:date', auth, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { date } = req.params;
    const updateData = { ...req.body, userId: req.userId, date };

    const log = await DailyLog.findOneAndUpdate(
      { userId: req.userId, date },
      updateData,
      { new: true, upsert: true, runValidators: true }
    );

    res.json(log);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
