import mongoose from 'mongoose';
import { Project } from '../models/Project.js';

export async function getProjects(_req, res, next) {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ error: 'Database is currently unavailable.' });
    }

    const projects = await Project.find().sort({ order: 1 }).lean();
    return res.status(200).json({ projects });
  } catch (error) {
    return next(error);
  }
}
