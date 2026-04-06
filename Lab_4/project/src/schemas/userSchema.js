const userResponseSchema = {
  type: 'object',
  properties: {
    name: { type: 'string' },
    age: { type: 'number' },
  },
  required: ['name', 'age'],
};

const createUserSchema = userResponseSchema;

module.exports = { createUserSchema, userResponseSchema };