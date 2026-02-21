import { Router, Response } from 'express';
import QuranGoal from '../models/QuranGoal';
import { auth, AuthRequest } from '../middleware/auth';

const router = Router();

// Get user's Quran goal
router.get('/', auth, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    let goal = await QuranGoal.findOne({ userId: req.userId });

    if (!goal) {
      // Create default goal
      goal = new QuranGoal({ userId: req.userId, targetCompletions: 1 });
      await goal.save();
    }

    res.json(goal);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Set/update Quran goal
router.put('/', auth, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { targetCompletions } = req.body;

    let goal = await QuranGoal.findOne({ userId: req.userId });

    if (goal) {
      goal.targetCompletions = targetCompletions;
      await goal.save();
    } else {
      goal = new QuranGoal({ userId: req.userId, targetCompletions });
      await goal.save();
    }

    res.json(goal);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get daily Quran reading schedule
router.get('/schedule', auth, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    let goal = await QuranGoal.findOne({ userId: req.userId });

    if (!goal) {
      goal = new QuranGoal({ userId: req.userId, targetCompletions: 1 });
      await goal.save();
    }

    const schedule = [];
    const totalPages = goal.totalPages * goal.targetCompletions;
    const dailyPages = goal.dailyPages;

    for (let day = 1; day <= 30; day++) {
      const fromPage = ((day - 1) * dailyPages) % goal.totalPages + 1;
      const toPage = Math.min(fromPage + dailyPages - 1, goal.totalPages);
      const khatmaNumber = Math.floor(((day - 1) * dailyPages) / goal.totalPages) + 1;

      schedule.push({
        day,
        fromPage,
        toPage,
        dailyPages,
        khatmaNumber,
      });
    }

    res.json({ goal, schedule });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
