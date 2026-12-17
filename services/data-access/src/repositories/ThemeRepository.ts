import fs from 'fs';
import path from 'path';
import { ThemeConfig, DEFAULT_THEME_TOKENS } from '../../../domain/entities';

export class ThemeRepository {
  private filePath: string;
  private defaultTheme: ThemeConfig = {
    name: "Default Dark",
    mode: "dark",
    tokens: { ...DEFAULT_THEME_TOKENS },
    updatedAt: new Date().toISOString(),
  };

  constructor() {
    this.filePath = path.join(process.cwd(), '../../data/theme.json');
  }

  async get(): Promise<ThemeConfig> {
    if (!fs.existsSync(this.filePath)) {
      return { ...this.defaultTheme, updatedAt: new Date().toISOString() };
    }
    try {
      const data = fs.readFileSync(this.filePath, 'utf-8');
      const saved = JSON.parse(data);
      // Auto-merge: new tokens get default values, saved tokens override defaults
      return {
        name: saved.name || this.defaultTheme.name,
        mode: saved.mode || this.defaultTheme.mode,
        tokens: { ...DEFAULT_THEME_TOKENS, ...(saved.tokens || {}) },
        updatedAt: saved.updatedAt ? new Date(saved.updatedAt).toISOString() : new Date().toISOString(),
      };
    } catch (err) {
      return { ...this.defaultTheme, updatedAt: new Date().toISOString() };
    }
  }

  async update(tokens: Record<string, string>): Promise<ThemeConfig> {
    const current = await this.get();
    // Sanitize: remove __typename and unknown keys
    const { __typename, ...sanitized } = tokens as any;

    const updatedTheme: ThemeConfig = {
      ...current,
      tokens: { ...current.tokens, ...sanitized },
      updatedAt: new Date().toISOString(),
    };

    fs.writeFileSync(this.filePath, JSON.stringify(updatedTheme, null, 2));
    return updatedTheme;
  }

  async reset(): Promise<ThemeConfig> {
    const resetTheme: ThemeConfig = {
      ...this.defaultTheme,
      updatedAt: new Date().toISOString(),
    };
    fs.writeFileSync(this.filePath, JSON.stringify(resetTheme, null, 2));
    return resetTheme;
  }
}
