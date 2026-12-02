import { useState } from "react";
import { useNavigate, useLocation } from "react-router";
import usuariosApi from "../../api/usuarios";
import "./Login.css";

import { salvarSessao } from "../../api/sessao";
import timesApi from "../../api/times";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const tipo = location.state?.tipo || "usuario";

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    setErro("");

    if (!email || !senha) {
      setErro("Preencha o e-mail e a senha.");
      return;
    }

    try {
      setCarregando(true);

      // 1. Faz o login do utilizador
      const usuario = await usuariosApi.login(email, senha);

      // 2. Tenta buscar o time, mas protege caso dê erro ou retorne null (comum para Administradores)
      let time = null;
      try {
        time = await timesApi.buscarPorUsuario(usuario.id_usuario);
      } catch (err) {
        console.log("Utilizador sem time associado.");
      }

      // 3. Guarda na sessão passando o time de forma segura (ou null)
      salvarSessao(usuario, time || null);

      // 4. Redirecionamento por tipo
      if (tipo === "admin") {
        if (usuario.tipo !== "Administrador" && usuario.tipo !== "Gerente") {
          setErro("Este usuário não possui acesso administrativo.");
          return;
        }

        navigate("/admin", {
          state: {
            usuario: usuario,
          },
        });
        return;
      } else {
        // Login de utilizador comum
        navigate("/meus-campeonatos", {
          state: {
            usuario: usuario,
          },
        });
      }
    } catch (error) {
      console.error("Erro no login:", error);
      setErro(error.message || "E-mail ou senha incorretos.");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>{tipo === "admin" ? "Login Administrador" : "Login Usuário"}</h1>

        <p>Entre para acessar sua conta.</p>

        <form onSubmit={handleSubmit}>
          <label>E-mail</label>

          <input
            type="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setErro("");
            }}
            placeholder="Digite seu e-mail"
            required
          />

          <label>Senha</label>

          <input
            type="password"
            value={senha}
            onChange={(event) => {
              setSenha(event.target.value);
              setErro("");
            }}
            placeholder="Digite sua senha"
            required
          />

          {erro && <p className="login-erro">{erro}</p>}

          <button type="submit" disabled={carregando}>
            {carregando ? "Entrando..." : "Entrar"}
          </button>
        </form>

        <button
          type="button"
          className="criar-conta"
          onClick={() =>
            navigate("/cadastro", {
              state: { tipo },
            })
          }
        >
          Criar novo cadastro
        </button>
      </div>
    </div>
  );
}
