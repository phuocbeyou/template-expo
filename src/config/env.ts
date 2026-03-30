export const ENV = {
  APP_ENV: process.env.EXPO_PUBLIC_APP_ENV ?? 'development',
  API_URL: process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000',
  AUTH_API_URL: process.env.EXPO_PUBLIC_AUTH_API_URL ?? 'http://localhost:3001',
} as const;

export const isDev = ENV.APP_ENV !== 'production';
