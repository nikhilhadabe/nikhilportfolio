import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { IUserRepository } from '../../../data-access/src/repositories/UserRepository';

export class AuthService {
  private readonly jwtSecret: string;

  constructor(private userRepo?: IUserRepository) {
    this.jwtSecret = process.env.JWT_SECRET || 'fallback_secret_for_development';
  }

  async login(email: string, password: string): Promise<string> {
    // 1. Check for DB User
    if (this.userRepo) {
      const user = await this.userRepo.findByEmail(email);
      if (user) {
        const isMatch = await bcrypt.compare(password, user.passwordHash);
        if (isMatch) {
          return this.signToken(user.email, user.role);
        }
      }
    }

    // 2. Fallback to Environment variables (Emergency/Initial Login)
    const envEmail = process.env.ADMIN_EMAIL || 'admin@antigravity.io';
    const envPass = process.env.ADMIN_PASSWORD || 'admin';

    if (email === envEmail && password === envPass) {
      return this.signToken(envEmail, 'admin');
    }

    throw new Error('Invalid credentials');
  }

  private signToken(email: string, role: string): string {
    const payload = { role, email };
    return jwt.sign(payload, this.jwtSecret, { expiresIn: '24h' });
  }

  verifyToken(token: string): any {
    try {
      return jwt.verify(token, this.jwtSecret);
    } catch (err) {
      return null;
    }
  }
}
