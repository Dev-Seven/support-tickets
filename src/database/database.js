import fs from "node:fs/promises"

// Constante que define o caminho do arquivo de banco de dados.
// O caminho é definido usando a classe URL, que permite criar URLs relativas 
// ao arquivo atual (import.meta.url). Isso garante que o caminho seja correto 
// independentemente de onde o código esteja sendo executado.
const DATABASE_PATH = new URL("db.json", import.meta.url);

export class Database {
    #database = {};

    constructor() {
        // Ao criar uma instância da classe Database, o método load() é chamado 
        // para carregar os dados do banco de dados.
        fs.readFile(DATABASE_PATH, "utf-8")
        .then(data => {
            // Se a leitura do arquivo for bem-sucedida, os dados são convertidos de JSON para um array
            this.#database = JSON.parse(data);
        })
        .catch(() => {
            // Se ocorrer um erro ao ler o arquivo (por exemplo, se o arquivo não existir),
            // o #database é inicializado como vazio atravez do método #persist()
            this.#persist();
        });
    }

    // Método para gravar os dados do banco no arquivo db.json. 
    // Ele converte o array #database em uma string JSON e escreve 
    // no arquivo especificado por DATABASE_PATH.
    #persist() {
        fs.writeFile(DATABASE_PATH, JSON.stringify(this.#database));
    }

    // Método para inserir um novo registro em uma tabela específica do banco de dados.
    insert(table, data) {
        // Verifica se a tabela já existe no banco de dados. Se existir, adiciona o novo registro ao array existente.
        // Se a tabela não existir, cria um novo array com o registro e atribui à tabela.
        // A verificação é feita usando Array.isArray() para garantir que a tabela seja um array antes de tentar adicionar o novo registro.
        if (Array.isArray(this.#database[table])) {
            this.#database[table].push(data);
        } else {
            this.#database[table] = [data];
        }

        // Após inserir o novo registro, chama o método #persist() para salvar as alterações no arquivo db.json.
        this.#persist();
    }

    // Método para selecionar registros de uma tabela específica do banco de dados.
    select (table, filters) {
        // Retorna os registros da tabela especificada. Se a tabela não existir, retorna um array vazio.
        let data = this.#database[table] ?? [];

        // Se filtros forem fornecidos, aplica-os aos dados.
        if (filters) {
            data = data.filter(item => {
                // Verifica se todos os filtros correspondem aos valores dos registros.
                return Object.keys(filters).every(key => item[key] === filters[key]);
            });
        }
        console.log('Data selecionada:', data); // Log para depuração, mostrando os dados selecionados após a aplicação dos filtros.
        return data;
    }

}