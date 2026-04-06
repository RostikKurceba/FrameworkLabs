const userService = require('../services/userService');

async function createUser(request, reply) {
  const user = request.body;
  const created = userService.createUser(user);
  return reply.code(201).send(created);
}

async function getUsers(request, reply) {
  const users = userService.getUsers();
  return reply.send(users);
}

module.exports = { createUser, getUsers };