// 1. Captura de elementos do DOM [1]
// Captura o input onde o usuário digita o ID do personagem [1]
const characterIdElement = document.getElementById('character-id');
// Captura o botão "Vai" [1]
const goButton = document.getElementById('go');
// Captura a tag <pre> onde o objeto do personagem será exibido [1]
const contentElement = document.getElementById('content');
// Captura a tag <img> onde a imagem do personagem será exibida [1]
const imageElement = document.getElementById('image');

// 2. Função para consumir a API (`fetchApi`)
// Esta função recebe um 'value' (o ID do personagem) como parâmetro [2]
const fetchApi = (value) => {
    // URL base da API do Rick and Morty [2]
    const baseUrl = "https://rickandmortyapi.com/api/";
    // Monta o endpoint final da API para buscar um personagem específico pelo ID [2, 3]
    const endpoint = `${baseUrl}character/${value}`; // Utiliza template literals para inserir o valor [3]

    // Realiza a requisição usando a função `fetch()`, que retorna uma Promise [2, 4]
    const result = fetch(endpoint)
        // Primeiro `.then()`: Processa a resposta inicial da requisição.
        // A resposta (`res`) é convertida para o formato JSON (`res.json()`),
        // que também retorna uma Promise [4].
        .then(res => {
            // console.log(res); // Linha usada no vídeo para depuração [4]
            return res.json();
        })
        // Segundo `.then()`: Recebe os dados já convertidos para JSON.
        // `data` agora é o objeto JavaScript contendo as informações do personagem [5].
        .then(data => {
            // console.log(data); // Linha usada no vídeo para depuração [5]
            return data; // Retorna os dados do personagem [6, 7]
        });

    // A função `fetchApi` retorna a Promise `result`, que eventualmente resolverá para os dados do personagem [7].
    return result;
}

// 3. Event Listener para o botão "Vai"
// Quando o botão 'goButton' é clicado, esta função assíncrona é executada [1, 7]
goButton.addEventListener('click', async (event) => { // A função é definida como `async` para permitir o uso de `await` [8]
    // `event.preventDefault()`: Previne o comportamento padrão do formulário (recarregar a página),
    // o que causaria a perda dos dados exibidos [9].
    event.preventDefault();

    // Captura o valor digitado no input (ID do personagem) [7]
    const characterId = characterIdElement.value;

    // Adiciona uma validação básica (não mostrada explicitamente no vídeo, mas boa prática)
    if (!characterId) {
        alert("Por favor, insira um ID de personagem.");
        return;
    }

    try {
        // `await fetchApi(characterId)`: Aguarda a Promise retornada por `fetchApi` ser resolvida.
        // O valor resolvido (o objeto do personagem) é armazenado na constante `result` [8, 10].
        const result = await fetchApi(characterId);

        // Exibe o objeto do personagem na tag <pre> [8, 9, 11]
        // `JSON.stringify(result, undefined, 2)`: Converte o objeto JavaScript em uma string JSON formatada.
        // O `undefined` é para a função `replacer` (não usada aqui) e `2` especifica 2 espaços para indentação,
        // tornando o JSON legível na tela [8, 10, 11].
        contentElement.textContent = JSON.stringify(result, undefined, 2);

        // Exibe a imagem do personagem [12]
        // O `src` da tag <img> é atualizado com a URL da imagem que vem do objeto retornado pela API (`result.image`) [10, 12].
        imageElement.src = result.image;
        imageElement.alt = result.name; // Define o texto alternativo da imagem (não mostrado explicitamente, mas boa prática)

    } catch (error) {
        // Em caso de erro na requisição (ex: ID inválido), loga o erro e exibe uma mensagem na tela.
        console.error("Erro ao buscar personagem:", error);
        contentElement.textContent = "Erro ao carregar os dados do personagem. Verifique o ID e tente novamente.";
        imageElement.src = ""; // Limpa a imagem em caso de erro
        imageElement.alt = "";
    }
});