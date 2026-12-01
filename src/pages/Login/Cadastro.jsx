import { useState } from "react";
import { useNavigate, useLocation } from "react-router";
import usuariosApi from "../../api/usuarios";

export default function Cadastro() {
  const navigate = useNavigate();
  const location = useLocation();

  const tipo = location.state?.tipo || "usuario";
  const isAdmin = tipo === "admin";

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [cidade, setCidade] = useState("");
  const [nomeTime, setNomeTime] = useState("");

  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setErro("");

    if (!nome || !email || !senha || !confirmarSenha) {
      setErro("Por favor, preencha todos os campos obrigatórios.");
      return;
    }

    if (!isAdmin && !nomeTime.trim()) {
      setErro("Por favor, informe o nome do seu time.");
      return;
    }

    if (senha !== confirmarSenha) {
      setErro("As senhas não coincidem.");
      return;
    }

    if (senha.length < 4) {
      setErro("A senha deve ter pelo menos 4 caracteres.");
      return;
    }

    try {
      setCarregando(true);
      const tipoUsuarioBanco = isAdmin ? "Administrador" : "Comum";

      await usuariosApi.criar({
        nome: nome.trim(),
        email: email.trim(),
        senha: senha,
        tipo: tipoUsuarioBanco,
        cidade: cidade.trim(),
        nome_time: !isAdmin ? nomeTime.trim() : null,
      });

      alert(
        `Cadastro de ${isAdmin ? "administrador" : "usuário"} realizado com sucesso!`,
      );

      navigate("/login", {
        state: { tipo },
      });
    } catch (error) {
      console.error("Erro ao cadastrar:", error);
      setErro(error.message || "Erro ao realizar o cadastro. Tente novamente.");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className="login-page">
      <div className="login-card" style={{ maxWidth: "560px" }}>
        <h1>{isAdmin ? "Criar Conta Administrador" : "Criar Conta Usuário"}</h1>
        <p>
          {isAdmin
            ? "Cadastre-se para administrar os campeonatos."
            : "Preencha os dados para criar sua conta e registrar seu time."}
        </p>

        <form onSubmit={handleSubmit}>
          {/* NOME COMPLETO E E-MAIL LADO A LADO */}
          <div style={{ display: "flex", gap: "12px" }}>
            <div style={{ flex: 1.2 }}>
              <label htmlFor="nome">Nome Completo</label>
              <input
                id="nome"
                type="text"
                value={nome}
                onChange={(e) => {
                  setNome(e.target.value);
                  setErro("");
                }}
                placeholder="Seu nome completo"
                required
              />
            </div>
            <div style={{ flex: 1.2 }}>
              <label htmlFor="email">E-mail</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErro("");
                }}
                placeholder="Seu e-mail"
                required
              />
            </div>
          </div>

          {/* SENHA E CONFIRMAR SENHA LADO A LADO */}
          <div style={{ display: "flex", gap: "12px" }}>
            <div style={{ flex: 1 }}>
              <label htmlFor="senha">Senha</label>
              <input
                id="senha"
                type="password"
                value={senha}
                onChange={(e) => {
                  setSenha(e.target.value);
                  setErro("");
                }}
                placeholder="Crie uma senha"
                required
              />
            </div>
            <div style={{ flex: 1 }}>
              <label htmlFor="confirmarSenha">Confirmar Senha</label>
              <input
                id="confirmarSenha"
                type="password"
                value={confirmarSenha}
                onChange={(e) => {
                  setConfirmarSenha(e.target.value);
                  setErro("");
                }}
                placeholder="Repita a senha"
                required
              />
            </div>
          </div>

          {/* CIDADE E NOME DO TIME LADO A LADO */}
          <div style={{ display: "flex", gap: "12px" }}>
            <div style={{ flex: 1 }}>
              <label htmlFor="cidade">Cidade</label>
              <input
                id="cidade"
                type="text"
                value={cidade}
                onChange={(e) => setCidade(e.target.value)}
                placeholder="Sua cidade"
              />
            </div>

            {!isAdmin && (
              <div style={{ flex: 1 }}>
                <label htmlFor="nomeTime">Nome do Time</label>
                <input
                  id="nomeTime"
                  type="text"
                  value={nomeTime}
                  onChange={(e) => {
                    setNomeTime(e.target.value);
                    setErro("");
                  }}
                  placeholder="Nome do time"
                  required
                />
              </div>
            )}
          </div>

          {erro && <p className="login-erro">{erro}</p>}

          <button
            type="submit"
            disabled={carregando}
            style={{ marginTop: "8px" }}
          >
            {carregando ? "Cadastrando..." : "Cadastrar"}
          </button>
        </form>

        <button
          type="button"
          className="criar-conta"
          onClick={() => navigate("/login", { state: { tipo } })}
        >
          Já tem uma conta? Faça login
        </button>
      </div>
    </div>
  );
}
