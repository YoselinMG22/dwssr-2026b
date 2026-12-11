import homeRouter from '../module/home/home.routes.js';
import diagRouter from '../module/diagnostics/diagnostics.routes.js';
import userRouter from '../module/users/users.routes.js';
import projectsRouter from '../module/projects/projects.routes.js';

// CONFIGURACIÓN DE LAS RUTAS DE LOS MÓDULOS
const domainRoutes = [
  {
    basePath: '/',
    router: homeRouter,
  },
  {
    basePath: '/users',
    router: userRouter,
  },
  {
    basePath: '/projects',
    router: projectsRouter,
  },
  {
    basePath: '/',
    router: diagRouter,
    enabled: process.env.NODE_ENV !== 'production',
  },
];

// ENRUTADOR MAESTRO DECLARATIVO
const addRoutes = (app) => {
  domainRoutes
    .filter(({ enabled = true }) => enabled)
    .forEach(({ basePath, router }) => {
      app.use(basePath, router);
    });
};

export default addRoutes;