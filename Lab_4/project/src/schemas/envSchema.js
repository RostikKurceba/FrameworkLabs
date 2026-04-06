const schema = {
  type: 'object',
  required: ['ADMIN_API_KEY', 'NODE_ENV'],
  properties: {
    ADMIN_API_KEY: { type: 'string' },
    NODE_ENV: { type: 'string', enum: ['development', 'production'] },
    PORT: { type: 'number', default: 3000 },
  },
};

module.exports = schema;