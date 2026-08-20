/**
 * Middleware para processar cada rota da aplicação.
*/
import { routes } from '../routes/indexRouter.js';
import { Database } from '../database/database.js';

const database = new Database();

// A função routeHandler é responsável por encontrar a rota correspondente 
// à requisição e chamar o controller da rota (no if seguinte).
export function routeHandler(request, response) {
    const route = routes.find(route => {
        return route.method === request.method && route.path === request.url;
    });

    // Se a rota for encontrada, chama o controller da rota
    if (route) {
        return route.controller({ request, response, database });
    }

    // Se a rota não for encontrada, retorna um erro 404
    return response.writeHead(404).end('not found');
}