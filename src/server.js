import http from 'node:http';

import { jsonHandler } from './middlewares/jsonHandler.js';
import { routeHandler } from './middlewares/routeHandler.js';

// Define a função listener que será chamada para cada requisição recebida
// A função listener chama o middleware jsonHandler para processar o corpo da requisição
// A função listener é assíncrona e aguarda a execução do middleware jsonHandler antes de continuar
// A função listener chama o middleware routeHandler para processar a rota da requisição
async function listener(request, response) {
    await jsonHandler(request, response);
    routeHandler(request, response);
}

// Cria um servidor HTTP e define a função listener para lidar com as requisições
http.createServer(listener).listen(3000);