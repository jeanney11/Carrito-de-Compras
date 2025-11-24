import { Router } from 'express';
import {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
} from '../controllers/User.controller.js';
import { authRequired, isAdmin } from '../middlewares/auth.middleware.js';

const router = Router();

router.get('/', authRequired, isAdmin, getUsers);
router.get('/:id', authRequired, isAdmin, getUserById);
router.post('/', authRequired, isAdmin, createUser);
router.put('/:id', authRequired, isAdmin, updateUser);
router.delete('/:id', authRequired, isAdmin, deleteUser);

export default router;
