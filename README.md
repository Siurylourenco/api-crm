# 🚀 Mini CRM SaaS - Arquitetura Multi-Tenant (Lourcode)

Um sistema completo de Gestão de Leads (CRM) no modelo SaaS, desenvolvido com foco em segurança, performance e isolamento de dados. 

Este projeto foi construído do zero, integrando uma interface moderna (Dark Mode Premium) com um back-end robusto e blindado, simulando um ambiente real de produção.

## ✨ Funcionalidades

* **Autenticação Segura:** Sistema de Login e Registro utilizando tokens **JWT** (JSON Web Tokens).
* **Criptografia de Dados:** Senhas dos usuários protegidas no banco de dados utilizando **Bcrypt**.
* **Arquitetura Multi-Tenant:** Isolamento total de dados. Cada usuário cadastrado possui sua própria sessão e visualiza exclusivamente os seus próprios leads.
* **Gestão de Leads:** Criação e listagem de clientes em tempo real.
* **Interface UI/UX:** Design no estilo "Sci-Fi/Neon" com renderização condicional, totalmente responsivo e com tratamento de erros de conexão.

## 🛠️ Tecnologias Utilizadas

**Front-end:**
* React (Vite)
* TypeScript (TSX)
* Tailwind CSS
* Fetch API (Integração de serviços)

**Back-end:**
* Python
* FastAPI (Alta performance e rotas assíncronas)
* Uvicorn (Servidor ASGI)
* PyJWT & Passlib (Segurança e Autenticação)

**Banco de Dados:**
* MySQL (Relacional)

---

## ⚙️ Como rodar o projeto localmente

Siga os passos abaixo para testar o projeto na sua máquina.

### 1. Banco de Dados (MySQL)
Certifique-se de ter o MySQL rodando (via XAMPP, Docker, etc) e crie o banco de dados e as tabelas:

sql
CREATE DATABASE minicrm_db;
USE minicrm_db;

CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    senha_hash VARCHAR(255) NOT NULL
);

CREATE TABLE leads (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    telefone VARCHAR(20) NOT NULL,
    status VARCHAR(50) DEFAULT 'Novo',
    usuario_email VARCHAR(255) NOT NULL
);
