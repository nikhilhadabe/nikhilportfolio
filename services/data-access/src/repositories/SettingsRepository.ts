import fs from 'fs';
import path from 'path';

export interface Settings {
  brandColorPrimary: string;
  brandColorSecondary: string;
  brandColorAccent: string;
  brandColorSurface: string;
  adminName: string;
  adminBio: string;
  profileImage?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  twitterUrl?: string;
  instagramUrl?: string;
  facebookUrl?: string;
  aboutMeImages?: string[];
}

export class SettingsRepository {
  private filePath: string;
  private defaultSettings: Settings = {
    brandColorPrimary: "#00f3ff",
    brandColorSecondary: "#bc13fe",
    brandColorAccent: "#00f3ff",
    brandColorSurface: "#0a0a0b",
    adminName: "NIKHIL",
    adminBio: "Full-Stack Developer & AI Enthusiast",
    profileImage: "",
    githubUrl: "https://github.com",
    linkedinUrl: "https://linkedin.com",
    twitterUrl: "https://twitter.com",
    instagramUrl: "https://instagram.com",
    facebookUrl: "https://facebook.com",
    aboutMeImages: []
  };

  constructor() {
    this.filePath = path.join(process.cwd(), '../../data/settings.json');
  }

  async get(): Promise<Settings> {
    if (!fs.existsSync(this.filePath)) {
      return this.defaultSettings;
    }
    try {
      const data = fs.readFileSync(this.filePath, 'utf-8');
      return { ...this.defaultSettings, ...JSON.parse(data) };
    } catch (err) {
      return this.defaultSettings;
    }
  }

  async update(updates: any): Promise<Settings> {
    const current = await this.get();
    // Sanitize input: Remove __typename and other disallowed fields
    const { __typename, ...sanitized } = updates;
    const updated = { ...current, ...sanitized };
    fs.writeFileSync(this.filePath, JSON.stringify(updated, null, 2));
    return updated;
  }
}
