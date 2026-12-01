import { useState } from "react";
import { useNavigate } from "react-router";

import "./CriarCampeonatos.css";

export default function CriarCampeonato() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nome: "",
    esporte: "Futebol",
    formato: "Pontos Corridos",
    dataInicio: "",
    dataTermino: "",
    maxTimes: "8",
    status: "Aguardando",
    descricao: "",
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((anterior) => ({
      ...anterior,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      const dadosParaEnviar = {
        nome: formData.nome,
        modalidade: formData.esporte,
        descricao: formData.descricao,
        max_times: Number(formData.maxTimes),
        data_inicio: formData.dataInicio || null,
        status: formData.status,
        // Remova a linha "local" caso ela não exista na tabela do Supabase
      };

      await campeonatosApi.criar(dadosParaEnviar);

      alert("Campeonato criado com sucesso no Supabase!");
      navigate("/admin");
    } catch (err) {
      alert("Erro ao criar o campeonato: " + err.message);
    }
  }

  return (
    <div className="admin-criar-page">
      {/* MENU LATERAL */}
      <aside className="admin-sidebar">
        {/* LOGO */}
        <div className="admin-logo">
          <div className="admin-logo-icon">★</div>

          <div>
            <strong>Liga dos</strong>
            <strong>Campeonatos</strong>
          </div>
        </div>

        {/* ADMINISTRADOR */}
        <div className="admin-perfil">
          <span>ADMINISTRADOR</span>

          <strong>Admin</strong>

          <p>admin@liga.com</p>
        </div>

        {/* MENU */}
        <nav className="admin-menu">
          <button type="button" onClick={() => navigate("/admin")}>
            <span>▦</span>
            Dashboard
          </button>

          <button type="button" className="menu-ativo">
            <span>★</span>
            Campeonatos
          </button>

          <button type="button">
            <span>♟</span>
            Times
          </button>

          <button type="button">
            <span>✪</span>
            Partidas
          </button>

          <button type="button">
            <span>♟</span>
            Usuários
          </button>

          <button type="button">
            <span>✓</span>
            Resultados
          </button>
        </nav>
      </aside>

      {/* CONTEÚDO */}
      <main className="admin-conteudo">
        <header className="admin-pagina-header">
          <h1>Criar Novo Campeonato</h1>

          <p>Preencha os dados do campeonato</p>
        </header>

        {/* FORMULÁRIO */}
        <form className="campeonato-form" onSubmit={handleSubmit}>
          <h2>Informações Gerais</h2>

          {/* NOME */}
          <div className="campo campo-largo">
            <label>Nome do Campeonato *</label>

            <input
              type="text"
              name="nome"
              value={formData.nome}
              onChange={handleChange}
              placeholder="Ex: Copa Futebol Amador 2026"
              required
            />
          </div>

          {/* DUAS COLUNAS */}
          <div className="form-grid">
            <div className="campo">
              <label>Esporte</label>

              <select
                name="esporte"
                value={formData.esporte}
                onChange={handleChange}
              >
                <option>Futebol</option>
                <option>Vôlei</option>
                <option>Basquete</option>
                <option>Futsal</option>
              </select>
            </div>

            <div className="campo">
              <label>Formato</label>

              <select
                name="formato"
                value={formData.formato}
                onChange={handleChange}
              >
                <option>Pontos Corridos</option>
                <option>Eliminatória</option>
                <option>Grupos</option>
                <option>Grupos + Eliminatória</option>
              </select>
            </div>

            <div className="campo">
              <label>Data de Início *</label>

              <input
                type="date"
                name="dataInicio"
                value={formData.dataInicio}
                onChange={handleChange}
                required
              />
            </div>

            <div className="campo">
              <label>Data de Término *</label>

              <input
                type="date"
                name="dataTermino"
                value={formData.dataTermino}
                onChange={handleChange}
                required
              />
            </div>

            <div className="campo">
              <label>Máx. de Times</label>

              <input
                type="number"
                name="maxTimes"
                value={formData.maxTimes}
                onChange={handleChange}
                min="2"
                max="64"
              />
            </div>

            <div className="campo">
              <label>Status</label>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option>Aguardando</option>
                <option>Inscrições abertas</option>
                <option>Em andamento</option>
                <option>Encerrado</option>
              </select>
            </div>
          </div>

          {/* DESCRIÇÃO */}
          <div className="campo campo-largo">
            <label>Descrição</label>

            <textarea
              name="descricao"
              value={formData.descricao}
              onChange={handleChange}
              placeholder="Descrição do campeonato..."
              rows="5"
            />
          </div>

          {/* BOTÕES */}
          <div className="form-acoes">
            <button
              type="button"
              className="botao-cancelar"
              onClick={() => navigate("/admin")}
            >
              Cancelar
            </button>

            <button type="submit" className="botao-criar">
              Criar Campeonato
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
