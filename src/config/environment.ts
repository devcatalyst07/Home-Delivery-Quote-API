import dotenv from 'dotenv';

dotenv.config();

export const PORT = process.env.PORT || 5000;

export const SMTP_CONFIG = {
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
};

export const EMAIL_CONFIG = {
  from: process.env.SMTP_USER,
  to: 'actionauto.leads@dealerscloud.com'
};

export const CORS_ORIGINS = [
  'http://localhost:3000',
  'http://localhost:3001'
];