async function userRoutes(fastify) {
  const userController = require('../controllers/userController');

  fastify.post('/', userController.createUser);
  fastify.get('/', userController.getUsers);
}

module.exports = userRoutes;