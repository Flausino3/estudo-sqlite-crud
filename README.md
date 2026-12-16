# estudo-sqlite-crud

Projeto de estudo de CRUD com Node.js, Sequelize e SQLite, desenvolvido como parte da task `#957` do onboarding do Projeto-IEE.

## Objetivo

Praticar persistência de dados com ORM, implementando as operações básicas (criar, listar, editar e excluir) em uma API e uma interface que a consome.

## Tecnologias

- Node.js, Express, Sequelize (ORM) e SQLite no back-end
- React e Vite no front-end

## Estrutura

```
estudo-sqlite-crud/
├── backend/    # API Node.js + Express + Sequelize + SQLite
└── frontend/   # React + Vite
```

## Rotas Back-end

| Método | Rota | Descrição |
|--------|------|-----------|
| POST | /api/users | cadastra |
| GET | /api/users | lista |
| GET | /api/users/:id | busca um |
| PUT | /api/users/:id | atualiza |
| DELETE | /api/users/:id | remove |

## Como rodar

**Backend** (porta 3000):
```bash
cd backend
npm install
npm run dev
```

**Frontend** (porta 5173):
```bash
cd frontend
npm install
npm run dev
```