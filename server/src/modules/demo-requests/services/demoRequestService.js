import { AppError } from '../../../common/errors/AppError.js';
import { resendService } from '../../../common/email/resendService.js';
import { demoRequestRepository } from '../repositories/demoRequestRepository.js';

export const demoRequestService = {
  async create({ productName, fullName, email, phone, companyName, message }) {
    if (!productName || !fullName || !email || !phone) {
      throw new AppError('Product, full name, email, and phone number are required', 400);
    }
    const created = await demoRequestRepository.create({
      productName: productName.trim(),
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      companyName: companyName?.trim() || '',
      message: message?.trim() || '',
    });
    resendService.notifyDemoRequest(created);
    return created;
  },
  getAll() {
    return demoRequestRepository.findAll();
  },
  updateStatus(id, status) {
    return demoRequestRepository.updateStatus(Number(id), status);
  },
  async remove(id) {
    await demoRequestRepository.remove(Number(id));
    return { success: true };
  },
};
