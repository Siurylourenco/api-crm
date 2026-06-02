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


2. Rodando o Back-end (Python/FastAPI)
Abra o terminal na pasta do back-end e execute:

Bash
# Crie e ative o ambiente virtual
python -m venv venv
venv\Scripts\activate # (No Windows)

# Instale as dependências
pip install fastapi uvicorn mysql-connector-python pyjwt passlib bcrypt==3.2.2

# Inicie o servidor
uvicorn main:app --reload
O servidor estará rodando em http://127.0.0.1:8000.

3. Rodando o Front-end (React/Vite)
Abra um novo terminal na pasta do front-end e execute:

Bash
# Instale as dependências do Node
npm install

# Inicie a aplicação
npm run dev
Acesse a aplicação no seu navegador pelo link gerado (geralmente http://localhost:5173).

📸 Screenshots
(Adicione aqui algumas imagens do seu projeto funcionando. Uma da tela de Login e outra do Painel de Leads)

🧠 Aprendizados e Desafios
Durante o desenvolvimento deste projeto, aprofundei meus conhecimentos em:

Integração ponta a ponta (Full Stack) entre React e FastAPI.

Resolução de problemas de comunicação (CORS e Headers de Autorização).

Implementação prática de Segurança da Informação (Hashing de senhas com limites de bytes e validação de tokens JWT).

Estruturação de Bancos de Dados Relacionais para aplicações SaaS (Isolamento de tabelas).

👩 Autora
Desenvolvido por Siury Lourenço.
    usuario_email VARCHAR(255) NOT NULL
);
