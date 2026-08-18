/**
 * É importante separar os controller em arquivos ou pastas.
 * Essa funções ficam separadas pois cada rota tem um controller
 * especifico para executar. Por isso esses métodos serão separados
 * em arquivos.
 */

import { randomUUID } from "node:crypto"

export function create({ request, response }){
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

    return response.end(JSON.stringify(ticket));
}