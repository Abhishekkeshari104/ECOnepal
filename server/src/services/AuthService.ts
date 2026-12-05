import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { IUserRepository } from '../repositories/IUserRepository';
import { userRepository } from '../repositories/UserRepository';
import { User, UserRole } from '../models/types';
import { config } from '../config/env';

export class AuthService {
  constructor(private userRepo: IUserRepository = userRepository) {}

  generateToken(user: User): string {
    const payload = {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      wardNumber: user.wardNumber,
      municipality: user.municipality,
    };
    return jwt.sign(payload, config.jwtSecret, { expiresIn: '7d' } as any);
  }

  async register(data: {
    name: string;
    email: string;
    password: string;
    role?: UserRole;
    phone?: string;
    wardNumber?: number;
    municipality?: string;
  }): Promise<{ user: User; token: string }> {
    const existing = await this.userRepo.findByEmail(data.email);
    if (existing) {
      throw new Error('An account with this email address already exists.');
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(data.password, salt);

    const role: UserRole = data.role && ['CITIZEN', 'COLLECTOR', 'ADMIN'].includes(data.role)
      ? data.role
      : 'CITIZEN';

    const newUser = await this.userRepo.create({
      name: data.name.trim(),
      email: data.email.trim().toLowerCase(),
      passwordHash,
      phone: data.phone?.trim() || '+977-9800000000',
      role,
      wardNumber: data.wardNumber || 3,
      municipality: data.municipality || 'Kalaiya Sub-Metropolitan City',
      rewardPoints: 10, // Initial 10 welcome Eco Points
      avatarUrl: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(data.name)}`,
    });

    const token = this.generateToken(newUser);
    const sanitizedUser = { ...newUser };
    delete sanitizedUser.passwordHash;

    return { user: sanitizedUser, token };
  }

  async login(email: string, password: string): Promise<{ user: User; token: string }> {
    const user = await this.userRepo.findByEmail(email);
    if (!user) {
      throw new Error('Invalid email or password.');
    }

    if (!user.passwordHash) {
      throw new Error('Account was created with social login. Please use Google Sign-In.');
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      throw new Error('Invalid email or password.');
    }

    const token = this.generateToken(user);
    const sanitizedUser = { ...user };
    delete sanitizedUser.passwordHash;

    return { user: sanitizedUser, token };
  }

  async googleLogin(googleData: {
    googleId: string;
    email: string;
    name: string;
    avatarUrl?: string;
  }): Promise<{ user: User; token: string }> {
    let user = await this.userRepo.findByGoogleId(googleData.googleId);

    if (!user) {
      user = await this.userRepo.findByEmail(googleData.email);
      if (user) {
        // Link Google ID
        user = await this.userRepo.update(user.id, {
          googleId: googleData.googleId,
          avatarUrl: googleData.avatarUrl || user.avatarUrl,
        });
      } else {
        // Create new Citizen via Google
        user = await this.userRepo.create({
          name: googleData.name,
          email: googleData.email.toLowerCase(),
          googleId: googleData.googleId,
          role: 'CITIZEN',
          avatarUrl: googleData.avatarUrl || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(googleData.name)}`,
          wardNumber: 3,
          municipality: 'Kalaiya Sub-Metropolitan City',
          rewardPoints: 20, // 20 welcome points for digital civic sign-in
        });
      }
    }

    if (!user) {
      throw new Error('Could not authenticate user with Google.');
    }

    const token = this.generateToken(user);
    const sanitizedUser = { ...user };
    delete sanitizedUser.passwordHash;

    return { user: sanitizedUser, token };
  }

  async getMe(userId: string): Promise<User | null> {
    const user = await this.userRepo.findById(userId);
    if (!user) return null;
    const sanitized = { ...user };
    delete sanitized.passwordHash;
    return sanitized;
  }
}

export const authService = new AuthService();
