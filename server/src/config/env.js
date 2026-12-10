import 'dotenv/config';

export const env = {
  port: Number(process.env.PORT) || 5000,
  databaseUrl: process.env.DATABASE_URL || '',
  jwtSecret: process.env.JWT_SECRET || 'taruna_tech_super_secret_jwt_key_2026',
  clientUrl: process.env.CLIENT_URL,
  resendApiKey: process.env.RESEND_API_KEY || '',
  resendFromEmail: process.env.RESEND_FROM_EMAIL || 'Taruna Technology <onboarding@resend.dev>',
  hrEmailId: process.env.HR_EMAIL_ID || process.env.NOTIFICATION_TO_EMAIL || '',
  mainEmailId: process.env.MAIN_EMAIL_ID || process.env.NOTIFICATION_TO_EMAIL || '',
};
