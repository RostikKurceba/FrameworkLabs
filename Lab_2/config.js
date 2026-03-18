// config.js
const REQUIRED_ENV_VARS = ['PORT', 'HOSTNAME', 'NODE_ENV'];

function validateEnv() {
  for (const key of REQUIRED_ENV_VARS) {
    if (!process.env[key]) {
      console.error(`❌ Missing env variable: ${key}`);
      process.exit(1);
    }
  }

  const port = Number(process.env.PORT);
  if (isNaN(port) || port <= 0) {
    console.error('❌ PORT must be a positive number');
    process.exit(1);
  }

  const allowedEnvs = ['development', 'production'];
  if (!allowedEnvs.includes(process.env.NODE_ENV)) {
    console.error('❌ NODE_ENV must be development or production');
    process.exit(1);
  }
}

validateEnv();

module.exports = {
  PORT: Number(process.env.PORT),
  HOSTNAME: process.env.HOSTNAME,
  NODE_ENV: process.env.NODE_ENV,
};