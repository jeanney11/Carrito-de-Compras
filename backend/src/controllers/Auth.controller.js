import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.model.js';

const JWT_SECRET = process.env.JWT_SECRET || 'devsecret';

// POST /api/auth/register
export const register = async (req, res) => {
  try {
    const { nombreCompleto, email, username, password } = req.body;

    if (!nombreCompleto || !email || !username || !password) {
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
      rol: 'cliente' // por defecto
    });

    await newUser.save();

    return res.status(201).json({
      id: newUser._id,
      username: newUser.username,
      rol: newUser.rol
    });
  } catch (error) {
    console.error('Error al registrar usuario:', error);
    return res.status(500).json({ message: 'Error interno del servidor' });
  }
};

// POST /api/auth/login
export const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username });
    if (!user)
      return res.status(400).json({ message: 'Usuario o contraseña inválidos' });

    const isValid = await bcrypt.compare(password, user.passwordHash);
    if (!isValid)
      return res.status(400).json({ message: 'Usuario o contraseña inválidos' });

    const token = jwt.sign(
      { id: user._id, username: user.username, rol: user.rol },
      JWT_SECRET,
      { expiresIn: '8h' }
    );

    return res.json({
      token,
      user: {
        id: user._id,
        username: user.username,
        rol: user.rol,
        nombreCompleto: user.nombreCompleto
      }
    });
  } catch (error) {
    console.error('Error al iniciar sesión:', error);
    return res.status(500).json({ message: 'Error interno del servidor' });
  }
};