# Calculadora de Imposto sobre Ganhos de Capital

Esta é uma aplicação de linha de comando para calcular o imposto sobre ganhos de capital em transações de ações, desenvolvida durante o processo de seleção do Nubank.

## Tecnologias Necessárias

* [NodeJS](https://nodejs.org/)
* [npm](https://www.npmjs.com/get-npm)

## Utilização

Após a instalação das tecnologias acima, você pode executar esta aplicação passando um arquivo com uma lista de transações, ou executando a aplicação e digitando as transações na entrada padrão linha por linha.

Para executar a aplicação de qualquer lugar do seu sistema, você pode usar o `npm link`:

1. Instale as dependências:

```bash
npm install
```

2. Vincule a aplicação:

```bash
npm link
```

Agora você pode executar a aplicação de qualquer lugar do seu sistema.

**Exemplo usando um arquivo:**

```bash
capital-gains < input.txt
```

**Exemplo usando a entrada padrão:**

```bash
capital-gains
[{"operation": "buy", "unit-cost": 10.00, "quantity": 100}, {"operation": "sell", "unit-cost": 15.00, "quantity": 50}]
```

## Formato de Entrada

A aplicação lê uma lista de transações da entrada padrão. Cada linha na entrada padrão é uma nova lista de transações.

Cada transação é um objeto JSON com as seguintes propriedades:

*   `operation`: O tipo de transação. Pode ser `"buy"` ou `"sell"`.
*   `unit-cost`: O custo de uma única unidade da ação.
*   `quantity`: O número de ações na transação.

**Exemplo:**

```json
[
    {"operation": "buy", "unit-cost": 10.00, "quantity": 100},
    {"operation": "sell", "unit-cost": 15.00, "quantity": 50}
]
```

## Formato de Saída

A aplicação gera uma lista de cálculos de impostos para cada transação.

Cada cálculo de imposto é um objeto JSON com a seguinte propriedade:

*   `tax`: O valor do imposto a ser pago pela transação.

**Exemplo:**

```json
[
    {"tax": 0},
    {"tax": 100}
]
```

## Testes

Para executar os testes, utilize o seguinte comando:

```bash
npm test
```

## Estrutura do Projeto

-   `app/`: Este diretório contém a lógica de negócio principal da aplicação.
    -   `index.js`: Este arquivo contém as funções para calcular o imposto sobre ganhos de capital.
-   `bin/`: Este diretório contém o arquivo executável da aplicação.
    -   `index.js`: O arquivo principal da aplicação, responsável por lidar com entrada e saída.
-   `node_modules/`: Este diretório contém as dependências do projeto.
-   `test/`: Este diretório contém os testes.
    -   `integration.test.js`: Testes de integração que verificam o comportamento da aplicação como um todo.
    -   `unit.test.js`: Testes unitários que focam na lógica principal de forma isolada.
-   `input.txt`: Um exemplo de arquivo de entrada.
-   `package-lock.json`: Este arquivo é gerado automaticamente para qualquer operação em que o npm modifica a árvore `node_modules` ou o `package.json`.
-   `package.json`: Este arquivo contém alguns metadados relevantes para o projeto, incluindo as dependências.
-   `README.md`: A versão em inglês deste arquivo.
-   `README.pt-BR.md`: Este arquivo.

## Dependências

* Jest

## Decisões Técnicas

- **Arquitetura Modular:** A aplicação é estruturada em duas partes principais: uma responsável por lidar com entrada/saída (`bin/index.js`) e outra pela lógica de negócio principal (`app/index.js`). Essa separação de responsabilidades torna a base de código mais fácil de entender e testar.

- **Imutabilidade:** A lógica principal evita a mutação dos dados de entrada. Para cada lista de transações, uma nova lista de impostos é criada e retornada, que é uma prática que ajuda a prevenir efeitos colaterais indesejados.

- **ES Modules (ESM):** A aplicação utiliza ES Modules para importar e exportar funções e pacotes. Este é o padrão moderno para JavaScript e permite uma melhor organização do código.

- **Garantia de Qualidade:** O projeto inclui testes unitários e de integração para garantir a qualidade da implementação. O Jest foi escolhido como framework de testes devido à sua ampla adoção no ecossistema Node.js, fornecendo uma ferramenta simples e poderosa para testes.
