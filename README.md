# estudo-sqlite-crud

Projeto de estudo de CRUD com Node.js, Sequelize e SQLite, desenvolvido como parte da task #957 (Mini-Projeto Sandbox) do onboarding do Projeto-IEE.

## Objetivo

Praticar persistência de dados com ORM, implementando as operações básicas (criar, listar, editar e excluir) em uma API simples.

## Tecnologias

- Node.js
- Express
- Sequelize (ORM)
- SQLite

## Rotas

| Método | Rota | Descrição |
|--------|------|-----------|
| POST | /api/users | cadastra |
| GET | /api/users | lista |
| GET | /api/users/:id | busca um |
| PUT | /api/users/:id | atualiza |
| DELETE | /api/users/:id | remove |

## Como rodar

```bash
git clone https://github.com/SEU-USUARIO/estudo-sqlite-crud.git
cd estudo-sqlite-crud
npm install
npm run dev
```