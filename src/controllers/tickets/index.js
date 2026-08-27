/**
 * Convenções usadas para nomear os arquivos de controller:
 * - CREATE: Criar
 * - INDEX: Listar
 * - SHOW: Mostrar
 * - UPDATE: Atualizar
 * - DELETE: Deletar
 */


export function index({ request, response, database }) {
    const {status} = request.query;
    const filters = status ? {status} : null; // Se o status for fornecido na query, cria um objeto de filtros com a propriedade status. Caso contrário, filters será null.

    // Retorna todos os tickets do banco de dados usando o método select da classe Database que recebe a tabela e os filtros.
    const tickets = database.select("tickets", filters);

    return response.writeHead(200).end(JSON.stringify(tickets));
}