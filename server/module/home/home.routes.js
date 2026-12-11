import express from 'express';

// Importo las acciones que quiero ejecutar
import { renderHome, about } from './home.controller.js';

// Creando un enrutador de Express
const homeRouter = express.Router();

// Encontrando las acciones (métodos) del controlador home
// GET '/', '/home', '/index'
homeRouter.get(['/', '/home', '/index'], renderHome);

// GET '/about' - Muestra la página de información
homeRouter.get('/about', about);

export default homeRouter;