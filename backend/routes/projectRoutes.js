import { Router } from 'express';
import {
  getProjects,
  getProjectBySlug,
  updateProject,
} from '../controllers/projectController.js';

const router = Router();

router.get('/', getProjects);
router.get('/:slug', getProjectBySlug);
router.put('/:id', updateProject);

export default router;
