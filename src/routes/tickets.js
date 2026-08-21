import { create } from "../controllers/tickets/create.js"
import { index } from "../controllers/tickets/index.js"

export const tickets = [
    {
        method: 'POST',
        path: '/tickets',
        // O controller que é invocado em routHandler.js é essa propriedade. 
        // O controller já passa para create os paramêtros request e response
        controller: create
    },

    {
        method: 'GET',
        path: '/tickets',
        // O controller que é invocado em routHandler.js é essa propriedade. 
        // O controller já passa para a função index os paramêtros
        controller: index
    },
]