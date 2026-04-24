# Senhor dos Aneis API

API RESTful desenvolvida em Node.js para gerenciamento de Racas e Personagens do universo ficticio do Senhor dos Aneis, de J. R. R. Tolkien.

---

## Sumario

- [Visao Geral](#visao-geral)
- [Arquitetura](#arquitetura)
- [Tecnologias](#tecnologias)
- [Estrutura de Diretorios](#estrutura-de-diretorios)
- [Instalacao e Configuracao](#instalacao-e-configuracao)
- [Execucao](#execucao)
- [Autenticacao](#autenticacao)
- [Endpoints](#endpoints)
- [Modelos de Dados](#modelos-de-dados)
- [Dados Iniciais](#dados-iniciais)
- [Documentacao Interativa](#documentacao-interativa)
- [Tratamento de Erros](#tratamento-de-erros)

---

## Visao Geral

A aplicacao expoe uma interface HTTP para operacoes de criacao, leitura, atualizacao e exclusao (CRUD) sobre dois recursos principais: Racas e Personagens. Os recursos estao relacionados entre si — cada personagem pertence obrigatoriamente a uma raca cadastrada.

As rotas de leitura sao publicas e nao requerem autenticacao. As rotas de escrita (criacao, atualizacao e exclusao) sao protegidas por autenticacao via JSON Web Token (JWT).

---

## Arquitetura

O projeto segue o padrao de camadas em quatro niveis:

- **Routes**: recebe as requisicoes HTTP e as delega ao controller correspondente.
- **Controllers**: extrai os dados da requisicao, chama o service e devolve a resposta HTTP.
- **Services**: contem as regras de negocio e validacoes da aplicacao.
- **DAO (Data Access Object)**: realiza o acesso ao banco de dados por meio dos models Mongoose.

Essa separacao garante que cada camada tenha uma unica responsabilidade, facilitando manutencao e testabilidade.

---

## Tecnologias

- Node.js
- Express — framework HTTP
- Mongoose — ODM para MongoDB
- JSON Web Token (jsonwebtoken) — autenticacao stateless
- Swagger UI Express + swagger-jsdoc — documentacao OpenAPI 3.0
- dotenv — gerenciamento de variaveis de ambiente
- Nodemon — recarga automatica em desenvolvimento

---

## Estrutura de Diretorios

```
src/
├── app.js                          Ponto de entrada da aplicacao
├── seed.js                         Script de populacao do banco de dados
├── swagger.js                      Configuracao da especificacao OpenAPI
├── config/
│   └── db.js                       Conexao com o MongoDB via Mongoose
├── models/
│   ├── Raca.js                     Schema Mongoose do recurso Raca
│   └── Personagem.js               Schema Mongoose do recurso Personagem
├── dao/
│   ├── racaDAO.js                  Acesso ao banco para o recurso Raca
│   └── personagemDAO.js            Acesso ao banco para o recurso Personagem
├── services/
│   ├── racaService.js              Regras de negocio do recurso Raca
│   └── personagemService.js        Regras de negocio do recurso Personagem
├── controllers/
│   ├── authController.js           Geracao do token JWT
│   ├── racaController.js           Controller do recurso Raca
│   └── personagemController.js     Controller do recurso Personagem
├── routes/
│   ├── auth.js                     Rota POST /auth/login
│   ├── racas.js                    Rotas CRUD /racas
│   └── personagens.js              Rotas CRUD /personagens
└── middlewares/
    ├── auth.js                     Verificacao do token JWT
    └── errorHandler.js             Tratamento centralizado de erros
```

---

## Instalacao e Configuracao

Pre-requisitos: Node.js 18 ou superior e uma instancia MongoDB acessivel.

Clone ou extraia o projeto e instale as dependencias:

```bash
npm install
```

Configure o arquivo `.env` na raiz do projeto:

```env
MONGO_URI=mongodb://127.0.0.1:27017/senhor-dos-aneis
JWT_SECRET=chave_secreta_de_sua_escolha
PORT=3000
```

---

## Execucao

Popular o banco de dados com os dados iniciais:

```bash
npm run seed
```

Iniciar o servidor em modo de desenvolvimento, com recarga automatica:

```bash
npm run dev
```

Iniciar o servidor em modo de producao:

```bash
npm start
```

---

## Autenticacao

As rotas de escrita exigem um token JWT valido enviado no cabecalho da requisicao:

```
Authorization: Bearer <token>
```

Para obter o token, realize uma requisicao POST para `/auth/login` com as seguintes credenciais:

```json
{
  "username": "admin",
  "password": "123"
}
```

O token retornado tem validade de 2 horas.

---

## Endpoints

### Autenticacao

| Metodo | Rota        | Autenticacao | Descricao                         |
|--------|-------------|--------------|-----------------------------------|
| POST   | /auth/login | Nao          | Realiza login e retorna token JWT |

### Racas

| Metodo | Rota       | Autenticacao | Descricao                      |
|--------|------------|--------------|--------------------------------|
| GET    | /racas     | Nao          | Lista todas as racas           |
| GET    | /racas/:id | Nao          | Retorna uma raca pelo ID       |
| POST   | /racas     | Sim          | Cria uma nova raca             |
| PUT    | /racas/:id | Sim          | Atualiza uma raca existente    |
| DELETE | /racas/:id | Sim          | Remove uma raca                |

Regra de integridade: uma raca nao pode ser removida enquanto houver personagens vinculados a ela. A tentativa retorna HTTP 409.

### Personagens

| Metodo | Rota             | Autenticacao | Descricao                        |
|--------|------------------|--------------|----------------------------------|
| GET    | /personagens     | Nao          | Lista todos os personagens       |
| GET    | /personagens/:id | Nao          | Retorna um personagem pelo ID    |
| POST   | /personagens     | Sim          | Cria um novo personagem          |
| PUT    | /personagens/:id | Sim          | Atualiza um personagem existente |
| DELETE | /personagens/:id | Sim          | Remove um personagem             |

Parametros de filtro disponiveis via query string:

- `GET /personagens?racaId={id}` — filtra personagens pela raca informada.
- `GET /personagens?sociedadeDoAnel=true` — retorna apenas membros da Sociedade do Anel.
- `GET /personagens?sociedadeDoAnel=false` — retorna apenas personagens do lado de Sauron.

---

## Modelos de Dados

### Raca

| Campo     | Tipo   | Obrigatorio | Restricoes                              |
|-----------|--------|-------------|------------------------------------------|
| nome      | String | Sim         | Unico                                    |
| descricao | String | Sim         |                                          |
| aliancas  | String | Sim         | Enum: Sociedade do Anel, Sauron, Neutra  |

### Personagem

| Campo           | Tipo     | Obrigatorio | Restricoes                       |
|-----------------|----------|-------------|----------------------------------|
| nome            | String   | Sim         |                                  |
| classe          | String   | Sim         | Enum: Guerreiro, Mago, Arqueiro  |
| forca           | Number   | Sim         | Minimo: 1                        |
| agilidade       | Number   | Sim         | Minimo: 1                        |
| inteligencia    | Number   | Sim         | Minimo: 1                        |
| constituicao    | Number   | Sim         | Minimo: 1                        |
| frase           | String   | Nao         |                                  |
| sociedadeDoAnel | Boolean  | Sim         |                                  |
| racaId          | ObjectId | Sim         | Referencia ao documento Raca     |

---

## Dados Iniciais

O script `npm run seed` apaga os dados existentes e popula o banco com os seguintes registros:

### Racas

| Nome   | Alianca           |
|--------|-------------------|
| Humano | Sociedade do Anel |
| Elfo   | Sociedade do Anel |
| Anao   | Sociedade do Anel |
| Maia   | Neutra            |
| Orc    | Sauron            |
| Goblin | Sauron            |

### Personagens

| Nome            | Classe    | Raca   | Forca | Agilidade | Inteligencia | Constituicao | Sociedade |
|-----------------|-----------|--------|-------|-----------|--------------|--------------|-----------|
| Aragorn         | Guerreiro | Humano | 10    | 7         | 6            | 60           | Sim       |
| Boromir         | Guerreiro | Humano | 7     | 6         | 3            | 40           | Sim       |
| Legolas         | Arqueiro  | Elfo   | 5     | 10        | 6            | 80           | Sim       |
| Gimli           | Guerreiro | Anao   | 9     | 2         | 4            | 60           | Sim       |
| Gandalf         | Mago      | Maia   | 2     | 3         | 10           | 80           | Sim       |
| Saruman         | Mago      | Maia   | 2     | 2         | 9            | 70           | Nao       |
| Orc Guerreiro   | Guerreiro | Orc    | 7     | 4         | 1            | 30           | Nao       |
| Uruk-hai        | Guerreiro | Orc    | 8     | 6         | 3            | 45           | Nao       |
| Goblin Arqueiro | Arqueiro  | Goblin | 3     | 6         | 1            | 20           | Nao       |

---

## Documentacao Interativa

Apos iniciar o servidor, a documentacao completa da API no formato OpenAPI 3.0 esta disponivel em:

```
http://localhost:3000/api-docs
```

A interface permite visualizar todos os endpoints, schemas e realizar requisicoes diretamente pelo navegador.

---

## Tratamento de Erros

Todos os erros sao tratados de forma centralizada pelo middleware `errorHandler`. As respostas seguem o padrao:

```json
{
  "error": "Descricao do erro"
}
```

| Situacao                       | HTTP |
|--------------------------------|------|
| Dados invalidos (Mongoose)     | 400  |
| ID com formato invalido        | 400  |
| Credenciais invalidas          | 401  |
| Token ausente ou expirado      | 401  |
| Recurso nao encontrado         | 404  |
| Conflito de integridade        | 409  |
| Erro interno do servidor       | 500  |
