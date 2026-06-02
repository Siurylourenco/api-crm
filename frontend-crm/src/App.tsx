import React, { useEffect, useState } from 'react';

interface Lead {
  id: number;
  nome: string;
  email: string;
  status: string;
}

function App() {
  const [estaLogado, setEstaLogado] = useState<boolean>(false);
  const [emailLogin, setEmailLogin] = useState<string>("");
  const [senhaLogin, setSenhaLogin] = useState<string>("");
  const [modoCadastro, setModoCadastro] = useState<boolean>(false);

  const [leads, setLeads] = useState<Lead[]>([]);
  const [nome, setNome] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [telefone, setTelefone] = useState<string>("");

  useEffect(() => {
    if (estaLogado) {
      fetch("http://127.0.0.1:8000/leads")
        .then(res => res.json())
        .then((data: Lead[]) => setLeads(data))
        .catch(err => console.error("Erro ao buscar leads:", err));
    }
  }, [estaLogado]);

  const autenticar = async () => {
    const url = modoCadastro ? "http://127.0.0.1:8000/registrar" : "http://127.0.0.1:8000/login";
    
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailLogin, senha: senhaLogin })
      });

      const data = await response.json();

      if (response.ok && !data.erro) {
        if (modoCadastro) {
          alert("Conta criada com sucesso! Agora faça o login.");
          setModoCadastro(false);
          setEmailLogin("");
          setSenhaLogin("");
        } else {
          localStorage.setItem("token", data.access_token);
          setEstaLogado(true);
        }
      } else {
        alert(data.erro || "Ocorreu um erro nas credenciais!");
      }
    } catch (error) {
      console.error("Erro crítico de conexão:", error);
      alert("❌ Erro de Conexão: O servidor Python está desligado ou o banco de dados falhou.");
    }
  };

  const sair = () => {
    localStorage.removeItem("token");
    setEstaLogado(false);
  };

  const cadastrarLead = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/leads", {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, email, telefone })
      });
      if (response.ok) {
        window.location.reload();
      }
    } catch (error) {
      alert("Erro ao cadastrar lead. Verifique o servidor.");
    }
  };

  if (!estaLogado) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#07050F] text-white p-4">
        <div className="bg-[#0D0914] p-8 rounded-2xl border border-purple-900/50 w-full max-w-md shadow-[0_0_25px_rgba(88,28,135,0.2)] text-center">
          <h1 className="text-3xl font-bold mb-2 text-purple-400 drop-shadow-[0_0_10px_rgba(168,85,247,0.4)]">
            {modoCadastro ? "Criar Conta" : "Acesso ao Sistema"}
          </h1>
          <p className="text-purple-200/60 mb-8 text-sm">
            {modoCadastro ? "Cadastre-se para gerenciar seus leads" : "Insira suas credenciais para continuar"}
          </p>

          <div className="flex flex-col gap-4">
            <input 
              type="email"
              value={emailLogin}
              className="bg-[#07050F] p-3 rounded border border-purple-900/50 w-full text-white outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all" 
              placeholder="Seu E-mail" 
              onChange={(e) => setEmailLogin(e.target.value)} 
            />
            <input 
              type="password"
              value={senhaLogin}
              className="bg-[#07050F] p-3 rounded border border-purple-900/50 w-full text-white outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all" 
              placeholder="Sua Senha" 
              onChange={(e) => setSenhaLogin(e.target.value)} 
            />
            <button 
              onClick={autenticar} 
              className="bg-purple-700 hover:bg-purple-500 w-full py-3 mt-4 rounded font-bold text-white transition-all shadow-[0_0_10px_rgba(126,34,206,0.5)] hover:shadow-[0_0_20px_rgba(168,85,247,0.8)]"
            >
              {modoCadastro ? "Registrar" : "Entrar"}
            </button>
          </div>

          <p className="mt-6 text-sm text-purple-200/50">
            {modoCadastro ? "Já tem uma conta?" : "Ainda não é cliente?"}{" "}
            <span 
              className="text-purple-400 cursor-pointer hover:underline font-semibold"
              onClick={() => {
                setModoCadastro(!modoCadastro);
                setEmailLogin("");
                setSenhaLogin("");
              }}
            >
              {modoCadastro ? "Faça login" : "Cadastre-se"}
            </span>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8 bg-[#07050F] text-white">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-purple-400 drop-shadow-[0_0_10px_rgba(168,85,247,0.4)]">
            Painel de Leads
          </h1>
          <button 
            onClick={sair}
            className="border border-purple-900 text-purple-400 hover:bg-purple-900/30 px-4 py-2 rounded text-sm font-bold transition-all"
          >
            Sair (Logout)
          </button>
        </div>

        <div className="bg-[#0D0914] p-6 rounded-xl border border-purple-900/50 mb-8 flex gap-4 shadow-[0_0_15px_rgba(88,28,135,0.15)]">
          <input className="bg-[#07050F] p-3 rounded border border-purple-900/50 w-full text-white outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all" placeholder="Nome" onChange={(e) => setNome(e.target.value)} />
          <input className="bg-[#07050F] p-3 rounded border border-purple-900/50 w-full text-white outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all" placeholder="E-mail" onChange={(e) => setEmail(e.target.value)} />
          <input className="bg-[#07050F] p-3 rounded border border-purple-900/50 w-full text-white outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all" placeholder="Telefone" onChange={(e) => setTelefone(e.target.value)} />
          <button onClick={cadastrarLead} className="bg-purple-700 hover:bg-purple-500 px-6 py-2 rounded font-bold text-white transition-all shadow-[0_0_10px_rgba(126,34,206,0.5)] hover:shadow-[0_0_20px_rgba(168,85,247,0.8)]">
            Cadastro
          </button>
        </div>

        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-purple-900/50 text-purple-400 uppercase text-sm font-bold tracking-wider">
              <th className="py-4">Nome</th>
              <th className="py-4">E-mail</th>
              <th className="py-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {leads.map(lead => (
              <tr key={lead.id} className="border-b border-purple-900/20 hover:bg-[#110C1D] transition-colors">
                <td className="py-4 font-medium">{lead.nome}</td>
                <td className="py-4 text-purple-200/60">{lead.email}</td>
                <td className="py-4">
                  <span className="bg-purple-900/20 border border-purple-500/30 text-purple-300 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide shadow-[0_0_5px_rgba(168,85,247,0.2)]">
                    {lead.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;