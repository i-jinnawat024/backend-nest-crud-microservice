import { registerAs } from '@nestjs/config';

export const DB_URL = 'db.user.url';

export default registerAs('db.user', () => ({
  url: process.env.DB_URL,
 
}));
