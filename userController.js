const db = require("../data/db.json");

let users = [...db.users];

exports.getUsers = (req, res) => {
  res.status(200).json(users);
};

exports.getUser = (req, res) => {
  const user = users.find(
    (u) => u.id === parseInt(req.params.id)
  );

  if (!user) {
    return res.status(404).json({
      message: "User not found"
    });
  }

  res.status(200).json(user);
};

exports.createUser = (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      message: "Name and email required"
    });
  }

  const newUser = {
    id: users.length + 1,
    name,
    email
  };

  users.push(newUser);

  res.status(201).json(newUser);
};

exports.updateUser = (req, res) => {
  const user = users.find(
    (u) => u.id === parseInt(req.params.id)
  );

  if (!user) {
    return res.status(404).json({
      message: "User not found"
    });
  }

  user.name = req.body.name || user.name;
  user.email = req.body.email || user.email;

  res.status(200).json(user);
};

exports.deleteUser = (req, res) => {
  users = users.filter(
    (u) => u.id !== parseInt(req.params.id)
  );

  res.status(200).json({
    message: "User deleted"
  });
};