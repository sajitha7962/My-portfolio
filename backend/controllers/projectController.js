import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Project from '../models/Project.js';
import { getDbStatus } from '../config/db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECTS_FILE = path.resolve(__dirname, '../data/projects.json');

async function readProjectsFile() {
  const raw = await fs.readFile(PROJECTS_FILE, 'utf-8');
  return JSON.parse(raw);
}

async function writeProjectsFile(projects) {
  await fs.writeFile(PROJECTS_FILE, `${JSON.stringify(projects, null, 2)}\n`, 'utf-8');
}

/**
 * GET /api/projects
 * Returns all portfolio projects ordered by `order`.
 * Uses MongoDB when connected (auto-seeding from projects.json if empty),
 * otherwise serves directly from backend/data/projects.json.
 */
export async function getProjects(req, res, next) {
  try {
    if (getDbStatus()) {
      let projects = await Project.find().sort({ order: 1, createdAt: 1 }).lean();
      if (projects.length === 0) {
        const seedData = await readProjectsFile();
        if (seedData.length > 0) {
          await Project.insertMany(seedData);
          projects = await Project.find().sort({ order: 1, createdAt: 1 }).lean();
        }
      }
      return res.status(200).json({
        success: true,
        source: 'mongodb',
        count: projects.length,
        data: projects,
      });
    }

    const projects = await readProjectsFile();
    projects.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

    return res.status(200).json({
      success: true,
      source: 'backend-file',
      count: projects.length,
      data: projects,
    });
  } catch (error) {
    return next(error);
  }
}

/**
 * GET /api/projects/:slug
 * Returns a single project by slug or id.
 */
export async function getProjectBySlug(req, res, next) {
  try {
    const { slug } = req.params;

    if (getDbStatus()) {
      const project = await Project.findOne({ slug }).lean();
      if (!project) {
        return res.status(404).json({ success: false, message: 'Project not found.' });
      }
      return res.status(200).json({ success: true, data: project });
    }

    const projects = await readProjectsFile();
    const project = projects.find((item) => item.slug === slug || item.id === slug);

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found.' });
    }

    return res.status(200).json({ success: true, data: project });
  } catch (error) {
    return next(error);
  }
}

/**
 * PUT /api/projects/:id
 * Allows updating project details (title, description, technologies, githubUrl, demoUrl, etc.)
 * through the backend API.
 */
export async function updateProject(req, res, next) {
  try {
    const { id } = req.params;
    const allowedFields = [
      'title',
      'category',
      'description',
      'highlights',
      'technologies',
      'githubUrl',
      'demoUrl',
      'featured',
      'order',
    ];

    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No valid project fields provided for update.',
      });
    }

    if (getDbStatus()) {
      const updated = await Project.findOneAndUpdate(
        { $or: [{ slug: id }, { _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }] },
        { $set: updates },
        { new: true, runValidators: true }
      ).lean();

      if (!updated) {
        return res.status(404).json({ success: false, message: 'Project not found.' });
      }
      return res.status(200).json({ success: true, data: updated });
    }

    const projects = await readProjectsFile();
    const index = projects.findIndex((item) => item.id === id || item.slug === id);

    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Project not found.' });
    }

    projects[index] = { ...projects[index], ...updates };
    await writeProjectsFile(projects);

    return res.status(200).json({ success: true, data: projects[index] });
  } catch (error) {
    return next(error);
  }
}
