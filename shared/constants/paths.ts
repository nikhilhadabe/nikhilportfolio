import path from 'path';

/**
 * Project-wide path constants
 */

// Root directory of the project (assuming this file is in shared/constants)
// But since this is a monorepo, we often use process.cwd() or similar.
// For the JSON data files, they are at the root 'data' directory.

export const DATA_DIR = path.join(process.cwd(), '../../data');

export const DATA_PATHS = {
  BLOG: path.join(DATA_DIR, 'blog.json'),
  MESSAGES: path.join(DATA_DIR, 'messages.json'),
  PROJECTS: path.join(DATA_DIR, 'projects.json'),
  RESUME: path.join(DATA_DIR, 'resume.json'),
  SETTINGS: path.join(DATA_DIR, 'settings.json'),
  SKILLS: path.join(DATA_DIR, 'skills.json'),
  THEME: path.join(DATA_DIR, 'theme.json'),
};
