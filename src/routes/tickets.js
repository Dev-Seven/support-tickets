import { create } from "../controllers/tickets/create.js"

export const tickets = [
    {
        method: 'POST',
        path: '/tickets',
        // O controller que é invocado em routHandler.js é essa propriedade. 
        // O controller já passa para create os paramêtros request e response
        controller: create
    },
]