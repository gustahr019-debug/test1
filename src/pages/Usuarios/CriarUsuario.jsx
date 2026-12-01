import { useState } from "react";
import { useNavigate, useLocation } from "react-router";

import CampoTexto from "../../components/inputs/CampoTexto";
import CampoSelecao from "../../components/inputs/CampoSelecao";
import BotaoRadio from "../../components/inputs/BotaoRadio";

import "./CriarUsuario.css";

export default function CriarUsuario() {
  const navigate = useNavigate();
  const location = useLocation();

  // Descobre qual tipo de cadastro foi escolhido
  const tipo = location.state?.tipo || "usuario";

  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    senha: "",
    confirmarSenha: "",
    nomeTime: "",
    cidade: "",
    pais: "",
    genero: "",
  });

  const [erro, setErro] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((anterior) => ({
      ...anterior,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    setErro("");

    if (formData.senha !== formData.confirmarSenha) {
      setErro("As senhas não são iguais.");
      return;
    }

    if (tipo === "usuario" && !formData.nomeTime) {
      setErro("Digite o nome do seu time.");
      return;
    }

    alert(
      tipo === "usuario"
        ? `Cadastro realizado!

Nome: ${formData.nome}
E-mail: ${formData.email}
Time: ${formData.nomeTime}
Cidade: ${formData.cidade}`
        : `Cadastro de administrador realizado!

Nome: ${formData.nome}
E-mail: ${formData.email}
Cidade: ${formData.cidade}`,
    );

    navigate("/login", {
      state: { tipo },
    });
  }

  return (
    <div className="cadastro-page">
      <div className="cadastro-card">
        {/* ÍCONE */}
        <div className="cadastro-icone">
          <svg
            viewBox="0 0 24 24"
            width="52"
            height="52"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M8 3h8v4a4 4 0 0 1-8 0V3Z" />
            <path d="M8 5H4a3 3 0 0 0 3 3" />
            <path d="M16 5h4a3 3 0 0 1-3 3" />
            <path d="M12 11v5" />
            <path d="M8 21h8" />
            <path d="M9 16h6" />
          </svg>
        </div>

        {/* TÍTULO */}

        <h1>
          {tipo === "admin" ? "Criar Conta Administrador" : "Criar Conta"}
        </h1>

        <p className="cadastro-subtitulo">
          {tipo === "admin"
            ? "Cadastre-se para administrar os campeonatos."
            : "Comece a participar dos campeonatos."}
        </p>

        <form onSubmit={handleSubmit}>
          {/* NOME */}

          <div className="campo-cadastro">
            <label>Nome Completo</label>

            <CampoTexto
              name="nome"
              value={formData.nome}
              onChange={handleChange}
              placeholder="Digite seu nome"
            />
          </div>

          {/* E-MAIL */}

          <div className="campo-cadastro">
            <label>E-mail</label>

            <CampoTexto
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="seu@email.com"
            />
          </div>

          {/* SENHA */}

          <div className="senhas-linha">
            <div className="campo-cadastro">
              <label>Senha</label>

              <input
                type="password"
                name="senha"
                value={formData.senha}
                onChange={handleChange}
                placeholder="••••••••"
              />
            </div>

            <div className="campo-cadastro">
              <label>Confirmar Senha</label>

              <input
                type="password"
                name="confirmarSenha"
                value={formData.confirmarSenha}
                onChange={handleChange}
                placeholder="••••••••"
              />
            </div>
          </div>

          {/* CAMPOS EXCLUSIVOS DO USUÁRIO */}

          {tipo === "usuario" && (
            <>
              <div className="senhas-linha">
                <div className="campo-cadastro">
                  <label>Nome do time</label>

                  <CampoTexto
                    name="nomeTime"
                    value={formData.nomeTime}
                    onChange={handleChange}
                    placeholder="Ex.: Atlético FC"
                  />
                </div>

                <div className="campo-cadastro">
                  <label>Cidade</label>

                  <CampoTexto
                    name="cidade"
                    value={formData.cidade}
                    onChange={handleChange}
                    placeholder="Ex.: São Paulo"
                  />
                </div>
              </div>
            </>
          )}

          {/* CAMPOS DO ADMINISTRADOR */}

          {tipo === "admin" && (
            <div className="campo-cadastro">
              <label>Cidade</label>

              <CampoTexto
                name="cidade"
                value={formData.cidade}
                onChange={handleChange}
                placeholder="Ex.: São Paulo"
              />
            </div>
          )}

          {/* ERRO */}

          {erro && <p className="cadastro-erro">{erro}</p>}

          {/* BOTÃO */}

          <button type="submit" className="botao-cadastrar">
            Cadastrar
          </button>
        </form>

        {/* LOGIN */}

        <div className="ja-tem-conta">
          <span>Já tem uma conta?</span>

          <button
            type="button"
            onClick={() =>
              navigate("/login", {
                state: { tipo },
              })
            }
          >
            Faça login
          </button>
        </div>

        {/* VOLTAR */}

        <button
          type="button"
          className="botao-voltar-cadastro"
          onClick={() => navigate("/")}
        >
          ← Voltar ao início
        </button>
      </div>
    </div>
  );
}
