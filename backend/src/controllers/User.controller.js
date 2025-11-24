import bcrypt from 'bcryptjs';
import User from '../models/User.model.js';

export const getUsers = async (req, res) => {
  try {
    const users = await User.find().select('-passwordHash');
    if (!users || users.length === 0) {
      return res.status(404).json({ message: 'No hay usuarios' });
    }
    return res.json(users);
  } catch (error) {
    console.error('Error al obtener usuarios:', error);
    return res.status(500).json({ message: 'Error interno del servidor' });
  }
};

export const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id).select('-passwordHash');
    if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });
    return res.json(user);
  } catch (error) {
    console.error('Error al obtener usuario:', error);
    return res.status(500).json({ message: 'Error interno del servidor' });
  }
};

export const createUser = async (req, res) => {
  try {
    const { nombreCompleto, email, username, password, rol } = req.body;

    if (!nombreCompleto || !email || !username || !password || !rol) {
      return res.status(400).json({ message: 'Faltan datos' });
    }

    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) {
      return res.status(400).json({ message: 'Email o usuario ya registrados' });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const newUser = new User({
      nombreCompleto,
      email,
      username,
      passwordHash,
      rol
    });

    await newUser.save();

    return res.status(201).json({
      id: newUser._id,
      username: newUser.username,
      rol: newUser.rol
    });
  } catch (error) {
    console.error('Error al crear usuario:', error);
    return res.status(500).json({ message: 'Error interno del servidor' });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombreCompleto, email, username, password, rol } = req.body;

    const dataToUpdate = {};
    if (nombreCompleto) dataToUpdate.nombreCompleto = nombreCompleto;
    if (email) dataToUpdate.email = email;
    if (username) dataToUpdate.username = username;
    if (rol) dataToUpdate.rol = rol;
    if (password) {
      dataToUpdate.passwordHash = await bcrypt.hash(password, 10);
    }

    const updatedUser = await User.findByIdAndUpdate(id, dataToUpdate, {
      new: true
    }).select('-passwordHash');

    if (!updatedUser) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    return res.json(updatedUser);
  } catch (error) {
    console.error('Error al actualizar usuario:', error);
    return res.status(500).json({ message: 'Error interno del servidor' });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    return res.json({ message: 'Usuario eliminado correctamente' });
  } catch (error) {
    console.error('Error al eliminar usuario:', error);
    return res.status(500).json({ message: 'Error interno del servidor' });
  }
};