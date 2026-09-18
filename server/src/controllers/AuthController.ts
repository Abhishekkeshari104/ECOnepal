import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/authMiddleware';
import { authService } from '../services/AuthService';
import { sendSuccess, sendError } from '../utils/responseHelper';

export class AuthController {
  async register(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { name, email, password, role, phone, wardNumber, municipality } = req.body;

      if (!name || !email || !password) {
        sendError(res, 'Name, email, and password are required.', 400, 'VALIDATION_ERROR');
        return;
      }

      if (password.length < 6) {
        sendError(res, 'Password must be at least 6 characters long.', 400, 'VALIDATION_ERROR');
        return;
      }

      const result = await authService.register({
        name,
        email,
        password,
        role,
        phone,
        wardNumber: wardNumber ? parseInt(wardNumber, 10) : undefined,
        municipality,
      });

      sendSuccess(res, result, 'Account registered successfully', 201);
    } catch (err: any) {
      sendError(res, err.message, 400, 'REGISTRATION_FAILED');
    }
  }

  async login(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        sendError(res, 'Email and password are required.', 400, 'VALIDATION_ERROR');
        return;
      }

      const result = await authService.login(email, password);
      sendSuccess(res, result, 'Logged in successfully');
    } catch (err: any) {
      sendError(res, err.message, 401, 'LOGIN_FAILED');
    }
  }

  async googleAuth(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { googleId, email, name, avatarUrl } = req.body;
      if (!email || !name) {
        sendError(res, 'Google email and name are required.', 400, 'VALIDATION_ERROR');
        return;
      }

      const gId = googleId || `google_${Date.now()}`;
      const result = await authService.googleLogin({
        googleId: gId,
        email,
        name,
        avatarUrl,
      });

      sendSuccess(res, result, 'Google authentication successful');
    } catch (err: any) {
      sendError(res, err.message, 400, 'OAUTH_FAILED');
    }
  }

  async getMe(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      if (!req.user) {
        sendError(res, 'Unauthenticated', 401, 'UNAUTHORIZED');
        return;
      }

      const user = await authService.getMe(req.user.id);
      sendSuccess(res, { user }, 'User profile retrieved');
    } catch (err: any) {
      sendError(res, err.message, 500, 'FETCH_ME_ERROR');
    }
  }
}

export const authController = new AuthController();
