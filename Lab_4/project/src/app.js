const Fastify = require('fastify');
const sensible = require('@fastify/sensible');
const cors = require('@fastify/cors');
const helmet = require('@fastify/helmet');
const envPlugin = require('@fastify/env');

const userRoutes = require('./routes/userRoutes');
const envSchema = require('./schemas/envSchema');

const fastify = Fastify({
  logger: {
    level: process.env.NODE_ENV === 'development' ? 'info' : 'error',
    prettyPrint: process.env.NODE_ENV === 'development',
  },
});

// Плагіни
fastify.register(sensible);
fastify.register(cors, {
  origin: process.env.NODE_ENV === 'development' ? '*' : 'https://your-production-domain.com',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
});
fastify.register(helmet, { global: true });
fastify.register(envPlugin, { schema: envSchema, dotenv: true });

// API Key Hook для приватних endpoint
fastify.addHook('onRequest', async (request, reply) => {
  if (request.routerPath === '/health/details') {
    const apiKey = request.headers['x-api-key'];
    if (!apiKey || apiKey !== fastify.config.ADMIN_API_KEY) {
      return reply.unauthorized('Invalid API key');
    }
  }
});

// Маршрути
fastify.register(userRoutes, { prefix: '/users' });

// Health endpoints
fastify.get('/health', async () => ({ status: 'ok' }));
fastify.get('/health/details', async () => ({
  pid: process.pid,
  nodeVersion: process.version,
  platform: process.platform,
  uptime: process.uptime(),
  memoryUsage: process.memoryUsage(),
}));

// Центральна обробка помилок
fastify.setErrorHandler((error, request, reply) => {
  fastify.log.error(error);
  reply.status(error.statusCode || 500).send({ error: error.message });
});

module.exports = fastify;