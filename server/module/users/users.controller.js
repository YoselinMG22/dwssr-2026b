// Controladores de usuarios
import listUsers from './users.service.js';

// Actions Methods for Users

// GET '/users/login' - Login de usuarios
export const login = (_req, res) => {
  // Lógica de login de usuarios
  res.send('Login de usuario 🚧 Under construction 🚧');
};

// GET '/users/logout' - Logout de usuarios
export const logout = (_req, res) => {
  // Lógica de logout de usuarios
  res.send('Logout de usuario 🚧 Under construction 🚧');
};

// GET '/users/register' - Registro de usuarios
export const register = (_req, res) => {
  // Lógica de registro de usuarios
  res.send('Registro de usuario 🚧 Under construction 🚧');
};

// GET '/users' - Obtener todos los usuarios
export const getUsers = (_req, res) => {
  const users = listUsers();

  res.json({ users });
};