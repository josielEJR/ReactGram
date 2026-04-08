# 🚀 Projeto Fullstack - React + Node.js + MongoDB

## 📌 Sobre o Projeto

Este é um projeto fullstack desenvolvido com foco em estudo e aprofundamento no ecossistema React, especialmente no uso de **Hooks**, **Custom Hooks** e **componentização**.

A aplicação simula um mini sistema social (estilo mini blog), permitindo interações como autenticação de usuários, criação de posts com imagens e outras operações comuns em aplicações modernas.

---

## 🧠 Objetivo

O principal objetivo deste projeto é consolidar conhecimentos práticos em:

* React e sua arquitetura baseada em componentes
* Hooks nativos e criação de hooks personalizados
* Gerenciamento de estado com Redux
* Integração com APIs
* Estruturação de backend com Node.js
* Operações CRUD com MongoDB

---

## 🏗️ Tecnologias Utilizadas

### 🔹 Frontend

* React
* React Router
* Redux (Slices)
* Custom Hooks
* CSS Modules / CSS puro

### 🔹 Backend

* Node.js
* Express
* MongoDB
* Mongoose
* JWT (autenticação)
* Multer (upload de imagens)

---

## 📁 Estrutura do Projeto

### 🔹 Backend

Organizado em camadas para facilitar manutenção e escalabilidade:

```
backend/
├── config/        # Configurações (ex: conexão com banco)
├── controllers/   # Lógica das requisições
├── middlewares/   # Autenticação, validações, etc
├── models/        # Schemas do MongoDB
├── routes/        # Definição das rotas
├── uploads/       # Armazenamento de arquivos
├── .env           # Variáveis de ambiente
```

---

### 🔹 Frontend

Estrutura modular com foco em reutilização e organização:

```
frontend/
├── src/
│   ├── components/   # Componentes reutilizáveis
│   ├── hooks/        # Hooks customizados
│   ├── pages/        # Páginas da aplicação
│   ├── services/     # Comunicação com API
│   ├── slices/       # Gerenciamento de estado (Redux)
│   ├── utils/        # Funções auxiliares
```

---

## ⚙️ Funcionalidades

* 🔐 Autenticação de usuários (login e registro)
* 📸 Upload de imagens
* 📝 Criação, edição e exclusão de posts
* ❤️ Interação com posts (curtidas)
* 🔎 Busca de conteúdo
* 🔒 Rotas protegidas

---

## 🧩 Destaques Técnicos

* Uso de **Custom Hooks** para reutilização de lógica
* Separação clara de responsabilidades no frontend e backend
* Gerenciamento global de estado com Redux Toolkit
* Integração completa entre frontend e backend via API REST
* Estrutura escalável e organizada

---

## ▶️ Como Rodar o Projeto

### 🔹 Backend

```bash
cd backend
npm install
npm run server
```

### 🔹 Frontend

```bash
cd frontend
npm install
npm start
```

---

## 📌 Considerações Finais

Este projeto foi desenvolvido com foco educacional, buscando aplicar boas práticas de desenvolvimento e explorar conceitos importantes do desenvolvimento fullstack moderno.

---

