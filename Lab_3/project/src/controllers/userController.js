const userService = require('../services/userService');
const validate = require('../validators/userValidator');

function createUser(req, res) {
  const valid = validate(req.body);

  if (!valid) {
    return res.status(400).json({
      errors: validate.errors,
    });
  }

  const user = userService.createUser(req.body);
  res.status(201).json(user);
}

function getUsers(req, res) {
  const users = userService.getUsers();
  res.json(users);
}

module.exports = {
  createUser,
  getUsers,
};
