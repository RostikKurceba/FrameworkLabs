async function itemRoutes(fastify) {
  const controller = require('../controllers/itemController');
  fastify.get('/', controller.getItems);
  fastify.get('/:id', controller.getItemById);
  fastify.post('/', controller.createItem);
  fastify.put('/:id', controller.updateItem);
  fastify.delete('/:id', controller.deleteItem);
  fastify.get('/export', controller.exportItems);
  fastify.post('/import', { preHandler: fastify.multipart }, controller.importItems);
}

module.exports = itemRoutes;