import getHomeViewModel from './home.service.js';

// GET '/about' - Muestra la página de información
export const about = (_req, res) => {
  res.send('⚠️ UNDER CONSTRUCTION: GET /about ⚠️');
};

// Controlador para mostrar la página de inicio
export const renderHome = (_req, res) => {
  // Cargando el viewModel
  const viewModel = getHomeViewModel();

  // Renderizando la vista
  res.render('index', viewModel);
};