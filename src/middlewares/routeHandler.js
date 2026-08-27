/**
 * Middleware para processar cada rota da aplicação.
*/
import { routes } from '../routes/indexRouter.js';
import { Database } from '../database/database.js';
import { extractQueryParams } from '../utils/extractQueryParams.js';

const database = new Database();

// A função routeHandler é responsável por encontrar a rota correspondente 
// à requisição e chamar o controller da rota (no if seguinte).
export function routeHandler(request, response) {
    const route = routes.find(route => {
        return route.method === request.method && route.path.test(request.url);
    });

    // Se a rota for encontrada, chama o controller da rota
    if (route) {
        const routeParams = route.path.exec(request.url);
        const {query} = routeParams.groups;

        console.log(extractQueryParams(query));
        request.query = query ? extractQueryParams(query) : {};

        return route.controller({ request, response, database });
    }

    // Se a rota não for encontrada, retorna um erro 404
    return response.writeHead(404).end('not found');
}