import express from 'express';

// Importando los controladores de usuarios
import { getUsers, login, logout, register } from './users.controller.js';

// Importando el Router de express para
// poder establecer las rutas
const userRouter = express.Router();

// Definiendo las rutas para los usuarios

// GET '/users/login' - Ruta para el login de usuarios
userRouter.get('/login', login);

// GET '/users/logout' - Ruta para el logout de usuarios
userRouter.get('/logout', logout);

// GET '/users/register' - Ruta para el registro de usuarios
userRouter.get('/register', register);

// GET '/users' - Ruta para obtener todos los usuarios
userRouter.get('/', getUsers);

// Exportando el router de usuarios
export default userRouter;