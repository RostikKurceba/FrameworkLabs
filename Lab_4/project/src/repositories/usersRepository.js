const users = [];

function addUser(user) {
  users.push(user);
  return user;
}

function getAllUsers() {
  return users;
}

module.exports = { addUser, getAllUsers };