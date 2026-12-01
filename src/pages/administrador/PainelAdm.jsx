import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import Times from "./times";
import Partidas from "./Partidas";
import "./PainelAdm.css";
import { sair, usuarioLogado } from "../../api/sessao";
import campeonatosApi from "../../api/campeonatos";
import timesApi from "../../api/times";
import partidasApi from "../../api/partidas";
import Etiqueta from "../../components/display/Etiqueta";
import RegistrarResultados from "./RegistrarResultados";

export default function PainelAdm() {
  const navigate = useNavigate();
  const [tela, setTela] = useState("dashboard");
  const [filtroStatus, setFiltroStatus] = useState("Todos");

  const [campeonatos, setCampeonatos] = useState([]);
  const [totalTimes, setTotalTimes] = useState(0);
  const [totalPartidas, setTotalPartidas] = useState(0);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  // Estado para Criar / Editar Campeonato
  const [formCampeonato, setFormCampeonato] = useState({
    id_campeonato: null,
    nome: "",
    modalidade: "Futebol",
    formato: "Pontos Corridos",
    max_times: "",
    data_inicio: "",
    local: "",
    descricao: "",
    status: "Aguardando",
  });

  useEffect(() => {
    if (!usuarioLogado()) {
      navigate("/", { replace: true });
    }
  }, [navigate]);

  async function carregarDadosDoPainel() {
    try {
      setCarregando(true);
      const usuarioAtual = usuarioLogado();

      // 1. Carrega apenas os campeonatos criados por este administrador específico
      let listaCampeonatos = [];
      if (campeonatosApi.listarPorUsuario) {
        listaCampeonatos = await campeonatosApi.listarPorUsuario(
          usuarioAtual.id_usuario,
        );
      } else {
        const todos = await campeonatosApi.listar();
        listaCampeonatos = (todos || []).filter(
          (c) => String(c.id_usuario) === String(usuarioAtual.id_usuario),
        );
      }
      setCampeonatos(listaCampeonatos || []);

      // Extrai apenas os IDs dos campeonatos deste admin para filtrar contadores
      const idsCampeonatosDoAdmin = (listaCampeonatos || []).map(
        (c) => c.id_campeonato,
      );

      if (idsCampeonatosDoAdmin.length > 0) {
        // 2. Conta apenas os times associados aos torneios deste admin
        const todosTimesInscritos = (await timesApi.listarInscritos)
          ? await timesApi.listarInscritos()
          : [];
        const timesDoAdmin = todosTimesInscritos.filter((t) =>
          idsCampeonatosDoAdmin.includes(t.id_campeonato),
        );
        setTotalTimes(timesDoAdmin.length);

        // 3. Conta apenas as partidas dos torneios deste admin
        const todasPartidas = await partidasApi.listar();
        const partidasDoAdmin = (todasPartidas || []).filter((p) =>
          idsCampeonatosDoAdmin.includes(p.id_campeonato),
        );
        setTotalPartidas(partidasDoAdmin.length);
      } else {
        setTotalTimes(0);
        setTotalPartidas(0);
      }
    } catch (err) {
      setErro("Erro ao carregar dados do painel: " + err.message);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    if (usuarioLogado()) {
      carregarDadosDoPainel();
    }
  }, []);

  if (!usuarioLogado()) {
    return null;
  }

  function handleFormChange(event) {
    const { name, value } = event.target;
    setFormCampeonato((anterior) => ({
      ...anterior,
      [name]: value,
    }));
  }

  function abrirCriarCampeonato() {
    setFormCampeonato({
      id_campeonato: null,
      nome: "",
      modalidade: "Futebol",
      formato: "Pontos Corridos",
      max_times: "",
      data_inicio: "",
      local: "",
      descricao: "",
      status: "Aguardando",
    });
    setTela("criar-campeonato");
  }

  function abrirEditarCampeonato(campeonato) {
    setFormCampeonato({
      id_campeonato: campeonato.id_campeonato,
      nome: campeonato.nome || "",
      modalidade: campeonato.modalidade || "Futebol",
      formato: campeonato.formato || "Pontos Corridos",
      max_times: campeonato.max_times || "",
      data_inicio: campeonato.data_inicio || "",
      local: campeonato.local || "",
      descricao: campeonato.descricao || "",
      status: campeonato.status || "Ativo",
    });
    setTela("editar-campeonato");
  }

  async function salvarCampeonato(event) {
    event.preventDefault();
    try {
      const usuarioAtual = usuarioLogado();
      const dadosPayload = {
        nome: formCampeonato.nome,
        modalidade: formCampeonato.modalidade,
        formato: formCampeonato.formato,
        max_times: Number(formCampeonato.max_times),
        data_inicio: formCampeonato.data_inicio,
        local: formCampeonato.local,
        descricao: formCampeonato.descricao,
        status: formCampeonato.status,
        id_usuario: usuarioAtual.id_usuario, // Vincula ao administrador logado
      };

      if (formCampeonato.id_campeonato) {
        await campeonatosApi.atualizar(
          formCampeonato.id_campeonato,
          dadosPayload,
        );
        alert("Campeonato atualizado com sucesso!");
      } else {
        await campeonatosApi.criar(dadosPayload);
        alert("Campeonato criado com sucesso!");
      }

      await carregarDadosDoPainel();
      setTela("dashboard");
    } catch (err) {
      alert("Erro ao salvar campeonato: " + err.message);
    }
  }

  async function excluirCampeonato(id) {
    const confirmar = window.confirm(
      "Deseja realmente excluir este campeonato?",
    );
    if (!confirmar) return;

    try {
      await campeonatosApi.deletar(id);
      await carregarDadosDoPainel();
    } catch (err) {
      alert(err.message);
    }
  }

  const campeonatosFiltrados = campeonatos.filter((camp) => {
    if (filtroStatus === "Todos") return true;
    return camp.status?.toLowerCase() === filtroStatus.toLowerCase();
  });

  return (
    <div className="painel-adm">
      {/* SIDEBAR */}
      <aside className="painel-sidebar">
        <div className="sidebar-logo"></div>

        <nav className="sidebar-menu">
          <div
            className={`sidebar-item ${tela === "dashboard" ? "ativo" : ""}`}
            onClick={() => setTela("dashboard")}
          >
            <span>🏆</span>
            <span>Campeonatos</span>
          </div>

          <div
            className={`sidebar-item ${tela === "times" ? "ativo" : ""}`}
            onClick={() => setTela("times")}
          >
            <span>👥</span>
            <span>Times</span>
          </div>

          <div
            className={`sidebar-item ${tela === "partidas" ? "ativo" : ""}`}
            onClick={() => setTela("partidas")}
          >
            <span>📅</span>
            <span>Partidas</span>
          </div>

          <div
            className={`sidebar-item ${tela === "registrar-resultados" ? "ativo" : ""}`}
            onClick={() => setTela("registrar-resultados")}
          >
            <span>⚽</span>
            <span>Registrar Resultados</span>
          </div>
        </nav>

        <button
          className="usuario-voltar"
          onClick={() => {
            sair();
            navigate("/");
          }}
        >
          <span>← Sair</span>
        </button>
      </aside>

      {/* ÁREA PRINCIPAL */}
      <div className="painel-area">
        <header className="painel-header">
          <div>
            <h1>Painel Administrativo</h1>
            <p>Gerencie campeonatos, times e partidas via Supabase.</p>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
            <button
              onClick={() => navigate("/campeonatos")}
              style={{
                backgroundColor: "#FF6B00",
                color: "#ffffff",
                border: "none",
                padding: "10px 16px",
                borderRadius: "8px",
                fontWeight: "600",
                cursor: "pointer",
                fontFamily: "Montserrat, sans-serif",
              }}
            >
              Visualizar campeonatos
            </button>

            <div className="painel-usuario">
              <div className="usuario-icone">👤</div>
              <div>
                <strong>Administrador </strong>
                <span>Conectado</span>
              </div>
            </div>
          </div>
        </header>

        {/* CONTEÚDO */}
        <main className="painel-conteudo">
          {erro && (
            <p style={{ color: "#FF6B00", marginBottom: "15px" }}>{erro}</p>
          )}

          {/* DASHBOARD / LISTA DE CAMPEONATOS */}
          {tela === "dashboard" && (
            <>
              <div className="conteudo-topo">
                <div>
                  <h2>Campeonatos</h2>
                  <p>Gerencie todos os seus campeonatos cadastrados.</p>
                </div>

                <button className="botao-novo" onClick={abrirCriarCampeonato}>
                  ＋ Novo Campeonato
                </button>
              </div>

              {/* Filtros de Status */}
              <div style={{ display: "flex", gap: "10px", margin: "20px 0" }}>
                {["Todos", "Ativo", "Encerrado", "Aguardando"].map((status) => (
                  <button
                    key={status}
                    onClick={() => setFiltroStatus(status)}
                    style={{
                      padding: "8px 16px",
                      borderRadius: "6px",
                      border: "none",
                      backgroundColor:
                        filtroStatus === status ? "#f97316" : "#1e293b",
                      color: "#ffffff",
                      cursor: "pointer",
                      fontWeight: "bold",
                    }}
                  >
                    {status}
                  </button>
                ))}
              </div>

              {/* CARDS DE RESUMO */}
              <div className="cards-resumo">
                <div className="card-resumo">
                  <div className="card-resumo-icone">🏆</div>
                  <div>
                    <span>Total de campeonatos</span>
                    <strong>{campeonatos.length}</strong>
                  </div>
                </div>

                <div className="card-resumo">
                  <div className="card-resumo-icone">👥</div>
                  <div>
                    <span>Times cadastrados</span>
                    <strong>{totalTimes}</strong>
                  </div>
                </div>

                <div className="card-resumo">
                  <div className="card-resumo-icone">⚽</div>
                  <div>
                    <span>Partidas</span>
                    <strong>{totalPartidas}</strong>
                  </div>
                </div>
              </div>

              {/* LISTA DE CAMPEONATOS */}
              <section className="secao-campeonatos">
                {carregando ? (
                  <p style={{ color: "#fff" }}>Carregando campeonatos...</p>
                ) : campeonatosFiltrados.length === 0 ? (
                  <div className="estado-vazio">
                    <div className="estado-vazio-icone">🏆</div>
                    <h3>Nenhum campeonato encontrado</h3>
                    <p>
                      Não há campeonatos criados por si com o status
                      selecionado.
                    </p>
                  </div>
                ) : (
                  <div className="lista-campeonatos">
                    {campeonatosFiltrados.map((campeonato) => (
                      <div
                        className="campeonato"
                        key={campeonato.id_campeonato}
                      >
                        <div className="campeonato-dados">
                          <h3>{campeonato.nome}</h3>
                          <div className="campeonato-info">
                            <span>🏅 {campeonato.modalidade}</span>
                            <span>
                              👥 {campeonato.quantidade_times || 0} /{" "}
                              {campeonato.max_times} times
                            </span>
                            <span>📅 {campeonato.data_inicio}</span>
                            <span>📍 {campeonato.local}</span>
                          </div>
                          {campeonato.descricao && (
                            <p className="campeonato-descricao">
                              {campeonato.descricao}
                            </p>
                          )}
                        </div>

                        <div className="campeonato-acoes">
                          <Etiqueta>{campeonato.status || "Ativo"}</Etiqueta>

                          <button
                            className="botao-editar"
                            onClick={() => abrirEditarCampeonato(campeonato)}
                          >
                            Editar
                          </button>

                          <button
                            className="botao-excluir"
                            onClick={() =>
                              excluirCampeonato(campeonato.id_campeonato)
                            }
                          >
                            Excluir
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </>
          )}

          {/* FORMULÁRIO: CRIAR OU EDITAR CAMPEONATO */}
          {(tela === "criar-campeonato" || tela === "editar-campeonato") && (
            <section className="criar-campeonato">
              <div className="conteudo-topo">
                <div>
                  <h2>
                    {tela === "editar-campeonato"
                      ? "Editar Campeonato"
                      : "Criar Campeonato"}
                  </h2>
                  <p>
                    {tela === "editar-campeonato"
                      ? "Atualize os dados do torneio."
                      : "Cadastre um novo campeonato no Supabase."}
                  </p>
                </div>
                <button
                  className="botao-cancelar"
                  onClick={() => setTela("dashboard")}
                >
                  ← Voltar
                </button>
              </div>

              <form className="form-campeonato" onSubmit={salvarCampeonato}>
                <div className="campo-form">
                  <label>Nome do Campeonato</label>
                  <input
                    type="text"
                    name="nome"
                    value={formCampeonato.nome}
                    onChange={handleFormChange}
                    placeholder="Ex.: Copa Municipal"
                    required
                  />
                </div>

                <div className="campo-form">
                  <label>Esporte / Modalidade</label>
                  <select
                    name="modalidade"
                    value={formCampeonato.modalidade}
                    onChange={handleFormChange}
                    required
                  >
                    <option value="Futebol">Futebol</option>
                    <option value="Vôlei">Vôlei</option>
                    <option value="Basquete">Basquete</option>
                    <option value="Futsal">Futsal</option>
                    <option value="Handebol">Handebol</option>
                    <option value="Outro">Outro</option>
                  </select>
                </div>

                {tela === "editar-campeonato" && (
                  <div className="campo-form">
                    <label>Status</label>
                    <select
                      name="status"
                      value={formCampeonato.status}
                      onChange={handleFormChange}
                      required
                    >
                      <option value="Ativo">Ativo</option>
                      <option value="Aguardando">Aguardando</option>
                      <option value="Encerrado">Encerrado</option>
                    </select>
                  </div>
                )}

                <div className="campo-form">
                  <label>Quantidade Máxima de Times</label>
                  <input
                    type="number"
                    name="max_times"
                    value={formCampeonato.max_times}
                    onChange={handleFormChange}
                    placeholder="Ex.: 8"
                    min="2"
                    required
                  />
                </div>

                <div className="campo-form">
                  <label>Data de Início</label>
                  <input
                    type="date"
                    name="data_inicio"
                    value={formCampeonato.data_inicio}
                    onChange={handleFormChange}
                    required
                  />
                </div>

                <div className="campo-form">
                  <label>Local</label>
                  <input
                    type="text"
                    name="local"
                    value={formCampeonato.local}
                    onChange={handleFormChange}
                    placeholder="Ex.: Ginásio Municipal"
                    required
                  />
                </div>

                <div className="campo-form">
                  <label>Descrição</label>
                  <textarea
                    name="descricao"
                    value={formCampeonato.descricao}
                    onChange={handleFormChange}
                    placeholder="Digite uma descrição para o campeonato..."
                    rows="5"
                  />
                </div>

                <div className="form-acoes">
                  <button
                    type="button"
                    className="botao-cancelar"
                    onClick={() => setTela("dashboard")}
                  >
                    Cancelar
                  </button>
                  <button type="submit" className="botao-salvar">
                    {tela === "editar-campeonato"
                      ? "Salvar Alterações"
                      : "Cadastrar Campeonato"}
                  </button>
                </div>
              </form>
            </section>
          )}

          {/* TIMES */}
          {tela === "times" && <Times campeonatosAdmin={campeonatos} />}

          {/* PARTIDAS */}
          {tela === "partidas" && <Partidas campeonatosAdmin={campeonatos} />}

          {/* REGISTRAR RESULTADOS */}
          {tela === "registrar-resultados" && (
            <RegistrarResultados campeonatosAdmin={campeonatos} />
          )}
        </main>
      </div>
    </div>
  );
}
