export async function jsonHandler(request, response) {
    const buffers = [];

    // Lê os dados do corpo da requisição em chunks e armazena em um array de buffers
    for await (const chunk of request) {
        buffers.push(chunk);
    }

    try {
        // Converte o buffer em uma string e, em seguida, em um objeto JSON
        request.body = JSON.parse(Buffer.concat(buffers).toString());
    } catch (error) {
        request.body = null;
    }
    
    // Seta o cabeçalho Content-Type para application/json
    response.setHeader('Content-Type', 'application/json');
}