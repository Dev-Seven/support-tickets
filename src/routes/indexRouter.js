import { tickets } from "./tickets.js";
import { parseRoutePath } from "../utils/parseRoutePath.js";

/**
 * Arquivo de rotas da aplicação.
 * Neste arquivo contem todas as rotas da aplicação, que são importadas de outros arquivos.
 */

// Exporta as rotas da aplicação, que são importadas de outros arquivos.
// A função parseRoutePath é utilizada para transformar a rota em um regex, 
// que irá capturar os parâmetros da rota e também a query string, caso exista.
export const routes = [...tickets].map(route => ({
    ...route, // Adiciona a propriedade "path" com o regex da rota, que irá capturar os parâmetros da rota e também a query string, caso exista.
    path: parseRoutePath(route.path)
}));