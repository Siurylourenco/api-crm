from fastapi import FastAPI
from pydantic import BaseModel
import mysql.connector
from fastapi.middleware.cors import CORSMiddleware
import jwt
from passlib.context import CryptContext
from datetime import datetime, timedelta

app = FastAPI()

# --- CONFIGURAÇÃO DE SEGURANÇA (CORS) ---
# Isso é o que impede aquele erro vermelho no console do navegador
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- CONFIGURAÇÕES DO SAAS (JWT E CRIPTOGRAFIA) ---
SECRET_KEY = "minha_chave_super_secreta_saas"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# --- CONEXÃO COM O BANCO ---
def conectar_banco():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password="",
        database="minicrm_db"
    )

# --- MODELOS DE DADOS ---
class Lead(BaseModel):
    nome: str
    email: str
    telefone: str

class Usuario(BaseModel):
    email: str
    senha: str

# ==========================================
#               ROTAS DE SAAS
# ==========================================
@app.post("/registrar")
def registrar_usuario(user: Usuario):
    conexao = conectar_banco() 
    try:
        cursor = conexao.cursor(dictionary=True)
        
        cursor.execute("SELECT email FROM usuarios WHERE email = %s", (user.email,))
        usuario_existente = cursor.fetchone()
        
        if usuario_existente:
            return {"erro": "⚠️ Atenção: Este e-mail já está cadastrado no sistema!"}
            
        # TRAVA DE SEGURANÇA: Corta a senha no limite de 72 caracteres suportado pelo bcrypt
        senha_segura = user.senha[:72]
        senha_criptografada = pwd_context.hash(senha_segura)
        
        sql = "INSERT INTO usuarios (email, senha_hash) VALUES (%s, %s)"
        valores = (user.email, senha_criptografada)
        cursor.execute(sql, valores)
        conexao.commit()
        
        return {"mensagem": "Usuário criado com sucesso!"}
        
    except Exception as e:
        return {"erro": f"Erro interno no servidor: {str(e)}"}
    finally:
        conexao.close()

@app.post("/login")
def login(user: Usuario):
    conexao = conectar_banco()
    cursor = conexao.cursor(dictionary=True)
    cursor.execute("SELECT * FROM usuarios WHERE email = %s", (user.email,))
    usuario_db = cursor.fetchone()
    conexao.close()
    
    if not usuario_db or not pwd_context.verify(user.senha, usuario_db['senha_hash']):
        return {"erro": "E-mail ou senha incorretos"}
    
    expiracao = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    dados_token = {
        "sub": usuario_db['email'],
        "exp": expiracao
    }
    
    token = jwt.encode(dados_token, SECRET_KEY, algorithm=ALGORITHM)
    return {"access_token": token, "token_type": "bearer"}

# ==========================================
#            ROTAS DE LEADS
# ==========================================

@app.get("/leads")
def listar_leads():
    conexao = conectar_banco()
    cursor = conexao.cursor(dictionary=True)
    cursor.execute("SELECT * FROM leads")
    leads = cursor.fetchall()
    conexao.close()
    return leads

@app.post("/leads")
def criar_lead(lead: Lead):
    conexao = conectar_banco()
    cursor = conexao.cursor()
    sql = "INSERT INTO leads (nome, email, telefone, status) VALUES (%s, %s, %s, 'Novo')"
    valores = (lead.nome, lead.email, lead.telefone)
    cursor.execute(sql, valores)
    conexao.commit()
    conexao.close()
    return {"mensagem": "Lead cadastrado!"}