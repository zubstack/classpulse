// export default () => ({
//   port: parseInt(process.env.PORT, 10) || 3000,
//   database: {
//     url: process.env.DATABASE_URL,
//   },
//   jwt: {
//     secret: process.env.JWT_SECRET || 'your-secret-key',
//     expiresIn: process.env.JWT_EXPIRES_IN || '15m',
//     refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
//   },
// });
export default () => ({
  nodeEnv: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT || '3000', 10),
  database: {
    host: process.env.DATABASE_HOST || 'localhost',
    port: parseInt(process.env.DATABASE_PORT || '5432', 10),
    name: process.env.DATABASE_NAME || 'classpulse',
    user: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    url: process.env.DATABASE_URL || '',
  },
  jwt: {
    secret: process.env.JWT_SECRET || 'default-secret',
    expiresIn: process.env.JWT_EXPIRES_IN || '15m',
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
  },
  logLevel: process.env.LOG_LEVEL || 'info',
});
