// routes/crudUserRoutes.js
import express from 'express';
import {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser
} from '../controllers/crudUserController.js';

const router = express.Router();

router.post('/create', createUser);
router.get('/getAll', getUsers);
router.get('/get/:id', getUserById);
router.put('/update/:id', updateUser);
router.delete('/delete/:id', deleteUser);

export default router;
