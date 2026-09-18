import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { config } from '../config/env';
import { userRepository } from '../repositories/UserRepository';
import { User, UserRole } from '../models/types';
import { sendError } from '../utils/responseHelper';

export interface AuthenticatedRequest extends Request {
  user?: User;
}

export async function authenticateToken(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : null;

  if (!token) {
    sendError(res, 'Authentication token required.', 401, 'UNAUTHORIZED');
    return;
  }

  try {
    const decoded = jwt.verify(token, config.jwtSecret) as { id: string; role: UserRole };
    const user = await userRepository.findById(decoded.id);

    if (!user) {
      sendError(res, 'User session invalid or user not found.', 401, 'USER_NOT_FOUND');
      return;
    }

    req.user = user;
    next();
  } catch (err: any) {
    sendError(res, 'Invalid or expired session token.', 403, 'TOKEN_EXPIRED_OR_INVALID');
  }
}

export function requireRoles(...roles: UserRole[]) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      sendError(res, 'Authentication required.', 401, 'UNAUTHORIZED');
      return;
    }

    if (!roles.includes(req.user.role)) {
      sendError(
        res,
        `Access denied. Requires one of roles: ${roles.join(', ')}`,
        403,
        'FORBIDDEN'
      );
      return;
    }

    next();
  };
}
