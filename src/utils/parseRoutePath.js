/**
 * Arquivo que trata a função de parse de rotas, para que seja possível extrair 
 * os parâmetros da rota e utilizá-los na aplicação.
*/

export function parseRoutePath(routePath) {
    // Regex para identificar os parâmetros da rota, que são definidos com o 
    // prefixo ":" seguido do nome do parâmetro. (Pegar ID)
    const routeParameterRegex = /:([a-zA-Z]+)/g;

    // Substitui os parâmetros da rota pelo regex que irá capturar os valores dos parâmetros.
    // Exemplo: "/products/:id?status=closed" => "/products/(?<id>[a-zA-Z0-9-_]+)?status=closed"
    const params = routePath.replaceAll(routeParameterRegex, "(?<$1>[a-zA-Z0-9-_]+)");

    // Cria um regex que irá capturar os parâmetros da rota e também a query string, caso exista.
    const pathRegex = new RegExp(`^${params}(?<query>\\?(.*))?$`);

    return pathRegex;


}