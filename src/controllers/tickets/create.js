/**
 * É importante separar os controller em arquivos ou pastas.
 * Essa funções ficam separadas pois cada rota tem um controller
 * especifico para executar. Por isso esses métodos serão separados
 * em arquivos.
 */

import { randomUUID } from "node:crypto"

export function create({ request, response, database }) {
    const { equipment, description, user_name } = request.body;

    const ticket = {
        id: randomUUID(),
        equipment,
        description,
        user_name,
        status: "open",
        createdAt: new Date(),
        updatedAt: new Date()
    }

    // Insere o ticket no banco de dados usando o método insert da classe Database.
    database.insert("tickets", ticket);

    return response.writeHead(201).end(JSON.stringify(ticket));
}