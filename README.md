#  Rick and Morty - Buscador de Personagens

Projeto simples feito com **HTML + JavaScript puro** que consome a API oficial do Rick and Morty para buscar informações de personagens pelo ID.

---

##  O que o projeto faz?

O usuário digita o **ID de um personagem** e clica no botão **"Vai"**. O sistema então:

1. Faz uma requisição para a API do Rick and Morty
2. Recebe os dados do personagem
3. Exibe o JSON formatado na tela
4. Mostra a imagem oficial do personagem

### Exemplos de IDs:
| ID | Personagem       |
|----|------------------|
| 1  | Rick Sanchez     |
| 2  | Morty Smith      |
| 3  | Summer Smith     |
| 4  | Beth Smith       |
| 5  | Jerry Smith      |
| 6  | Abadango Cluster Princess |

---

##  Tecnologias utilizadas

- **HTML5**
- **JavaScript (Vanilla)**
- **Fetch API**
- **Async/Await + Promises (.then)**
- **Rick and Morty API** → [https://rickandmortyapi.com](https://rickandmortyapi.com)

---

##  Como o código funciona

### 1. Estrutura HTML
O HTML contém:
- Um formulário com campo de ID e botão "Vai"
- Uma tag `<pre>` para mostrar o JSON formatado
- Uma tag `<img>` para exibir a imagem do personagem
- O arquivo `script.js` sendo carregado no final do `body`

### 2. JavaScript (`script.js`)

#### Captura dos elementos:
```js
const characterIdElement = document.getElementById('character-id');
const goButton = document.getElementById('go');
const contentElement = document.getElementById('content');
const imageElement = document.getElementById('image');
