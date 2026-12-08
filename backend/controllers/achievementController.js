import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ACHIEVEMENTS_FILE = path.resolve(__dirname, '../data/achievements.json');

/**
 * GET /api/achievements
 * Returns verified achievements from backend/data/achievements.json.
 */
export async function getAchievements(req, res, next) {
  try {
    const raw = await fs.readFile(ACHIEVEMENTS_FILE, 'utf-8');
    const achievements = JSON.parse(raw);

    return res.status(200).json({
      success: true,
      count: achievements.length,
      data: achievements,
    });
  } catch (error) {
    return next(error);
  }
}
