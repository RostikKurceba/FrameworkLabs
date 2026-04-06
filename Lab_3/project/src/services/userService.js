const users = require('../data/users');

function createUser(user) {
  users.push(user);
  return user;
}

function getUsers() {
  return users;
}

module.exports = {
  createUser,
  getUsers,
};
