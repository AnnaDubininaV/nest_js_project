import { registerAs } from '@nestjs/config';

export const DEFAULT_PORT = 3000;

export default registerAs('app', () => ({
  env: process.env.NODE_ENV,
  port: parseInt(process.env.PORT ?? '3000', 10),
}));
