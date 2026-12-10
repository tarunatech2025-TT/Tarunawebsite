import bcrypt from 'bcryptjs';
import { signToken } from '../../../common/auth/jwt.js';
import { AppError } from '../../../common/errors/AppError.js';
import { authRepository } from '../repositories/authRepository.js';

export const authService = {
  async login(username, password) {
    if (!username || !password) {
      throw new AppError('Username and password are required', 400);
    }

    const admin = await authRepository.findByUsername(username.trim());
    if (!admin) throw new AppError('Invalid credentials', 401);

    const valid = await bcrypt.compare(password, admin.passwordHash);
    if (!valid) throw new AppError('Invalid credentials', 401);

    const token = signToken({ id: admin.id, username: admin.username, role: admin.role });
    return {
      token,
      admin: { id: admin.id, username: admin.username, role: admin.role },
    };
  },

  async changePassword(adminId, currentPassword, newPassword) {
    if (!currentPassword || !newPassword || newPassword.length < 6) {
      throw new AppError('Valid current password and new password (min 6 chars) required', 400);
    }

    const admin = await authRepository.findById(adminId);
    if (!admin) throw new AppError('Admin not found', 404);

    const valid = await bcrypt.compare(currentPassword, admin.passwordHash);
    if (!valid) throw new AppError('Current password is incorrect', 401);

    const passwordHash = await bcrypt.hash(newPassword, 10);
    await authRepository.updatePassword(admin.id, passwordHash);
    return { message: 'Password updated successfully' };
  },
};
