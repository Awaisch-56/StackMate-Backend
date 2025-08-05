import crudUserModel from "../models/crudUserModel.js";

const orderUserFields = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  age: user.age,
  phone: user.phone,
  gender: user.gender,
  address: user.address,
  isActive: user.isActive,
  createdAt: user.createdAt,
});

export const createUser = async (req, res) => {
  try {
    const user = await crudUserModel.create(req.body);
    res.status(201).json(orderUserFields(user));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const getUsers = async (req, res) => {
  try {
    const users = await crudUserModel.find();
    res.json(users.map(orderUserFields));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getUserById = async (req, res) => {
  try {
    const user = await crudUserModel.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(orderUserFields(user));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateUser = async (req, res) => {
  try {
    const user = await crudUserModel.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(orderUserFields(user));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const user = await crudUserModel.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
