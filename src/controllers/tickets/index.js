/**
 * Convenções usadas para nomear os arquivos de controller:
 * - CREATE: Criar
 * - INDEX: Listar
 * - SHOW: Mostrar
 * - UPDATE: Atualizar
 * - DELETE: Deletar
 */


export function index({ request, response, database }) {
    // Retorna todos os tickets do banco de dados usando o método select da classe Database.
    const tickets = database.select("tickets");

    return response.writeHead(200).end(JSON.stringify(tickets));
}