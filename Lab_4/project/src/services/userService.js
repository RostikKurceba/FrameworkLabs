const usersRepository = require('../repositories/usersRepository');

function createUser(user) {
  return usersRepository.addUser(user);
}

function getUsers() {
  return usersRepository.getAllUsers();
}

module.exports = { createUser, getUsers };