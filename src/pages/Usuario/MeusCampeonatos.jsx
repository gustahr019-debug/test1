import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import Tipografia from "../../components/display/Tipografia";
import Etiqueta from "../../components/display/Etiqueta";
import Botao from "../../components/inputs/Botao";
import campeonatosApi from "../../api/campeonatos";
import timesApi from "../../api/times";
import { sair, timeLogado, usuarioLogado } from "../../api/sessao";
import Classificacao from "./Classificacao"; // ou "./pages/Usuario/Classificacao" se for no App.jsx
import Perfil from "./Perfil"; // Ajuste o caminho se necessário (ex: ./Perfil ou ../Usuario/Perfil)
import "./MeusCampeonatos.css";

export default function MeusCampeonatos() {
  const navigate = useNavigate();
  const [campeonatos, setCampeonatos] = useState([]);
  const [meusTimes, setMeusTimes] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [busca, setBusca] = useState("");
  const [abaAtiva, setAbaAtiva] = useState("campeonatos"); // "campeonatos", "perfil", "calendario", "rankings"

  useEffect(() => {
    console.log(!usuarioLogado());
    if (!usuarioLogado()) {
      navigate("/", { replace: true });
    }

    if (!timeLogado()) {
      navigate("/");
    }
  }, [navigate]);

  async function carregarDados() {
    try {
      setCarregando(true);
      const [dadosCampeonatos, dadosTimes] = await Promise.all([
        campeonatosApi.listar(),
        timesApi.listarInscricoes(timeLogado().id_time),
      ]);
      setCampeonatos(dadosCampeonatos || []);
      setMeusTimes(dadosTimes || []);
    } catch (err) {
      setErro("Erro ao carregar dados: " + err.message);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarDados();
  }, []);

  async function participarCampeonato(campeonato) {
    const timeAtual = timeLogado();
    if (!timeAtual) {
      alert("Nenhum time logado encontrado na sessão.");
      return;
    }

    const idCamp = campeonato.id_campeonato || campeonato.id;

    const confirmar = window.confirm(
      `Deseja inscrever o seu time "${timeAtual.nome}" no campeonato "${campeonato.nome}"?`,
    );
    if (!confirmar) return;

    try {
      await timesApi.inscreverNoCampeonato(timeAtual.id_time, idCamp);
      alert("Time inscrito com sucesso no campeonato!");
      await carregarDados();
    } catch (err) {
      alert("Erro ao inscrever o time: " + err.message);
    }
  }

  const campeonatosFiltrados = campeonatos.filter((camp) =>
    camp.nome?.toLowerCase().includes(busca.toLowerCase()),
  );

  return (
    <div className="usuario-page">
      <aside className="usuario-sidebar">
        <button
          className="usuario-voltar"
          onClick={() => {
            sair();
            navigate("/");
          }}
        >
          ← Voltar ao Início
        </button>
        <nav>
          <button
            className={`usuario-menu-item ${abaAtiva === "campeonatos" ? "ativo" : ""}`}
            onClick={() => setAbaAtiva("campeonatos")}
          >
            <span>🏆</span>
            <span>Campeonatos</span>
          </button>

          <button
            className={`usuario-menu-item ${abaAtiva === "perfil" ? "ativo" : ""}`}
            onClick={() => setAbaAtiva("perfil")}
          >
            <span>♙</span>
            <span>Meu Perfil</span>
          </button>

          <button
            className={`usuario-menu-item ${abaAtiva === "calendario" ? "ativo" : ""}`}
            onClick={() => setAbaAtiva("calendario")}
          >
            <span>▣</span>
            <span>Calendário</span>
          </button>

          <button
            className={`usuario-menu-item ${abaAtiva === "rankings" ? "ativo" : ""}`}
            onClick={() => setAbaAtiva("rankings")}
          >
            <span>▤</span>
            <span>Rankings</span>
          </button>
        </nav>
      </aside>

      <main
        className={`usuario-content ${
          abaAtiva === "perfil" ? "usuario-content-perfil" : ""
        }`}
      >
        {abaAtiva === "campeonatos" && (
          <>
            <header className="usuario-header">
              <div>
                <Tipografia variant="h1">Meus Campeonatos</Tipografia>
                <span>
                  Gerencie suas inscrições e encontre novos campeonatos.
                </span>
              </div>
            </header>

            {erro && (
              <p style={{ color: "#ef4444", marginBottom: "15px" }}>{erro}</p>
            )}

            <section className="usuario-section">
              <Tipografia variant="h2">Inscrições Ativas</Tipografia>
              {carregando ? (
                <div style={{ color: "#94a3b8" }}>Carregando...</div>
              ) : meusTimes.length === 0 ? (
                <div style={{ color: "#94a3b8" }}>
                  Você não está participando de nenhum campeonato.
                </div>
              ) : (
                meusTimes.map((time) => (
                  <div className="inscricao-card" key={time.id_time || time.id}>
                    <div>
                      <Tipografia variant="h3">
                        {time.campeonatos?.nome ||
                          time.campeonato ||
                          "Campeonato"}
                      </Tipografia>
                      <div>🏆 Time: {time.nome}</div>
                    </div>
                    <Etiqueta color="primary">Inscrito</Etiqueta>
                    <Botao onClick={() => setAbaAtiva("rankings")}>
                      Ver Classificação
                    </Botao>
                  </div>
                ))
              )}
            </section>

            <section className="usuario-section">
              <Tipografia variant="h2">Campeonatos Disponíveis</Tipografia>
              <input
                className="busca-campeonato"
                placeholder="🔍 Buscar campeonatos..."
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
              />
              {campeonatosFiltrados.map((campeonato) => {
                const idCamp = campeonato.id_campeonato || campeonato.id;
                const jaParticipa = meusTimes.some(
                  (t) =>
                    String(t.id_campeonato || t.campeonatoId) ===
                    String(idCamp),
                );
                return (
                  <div className="campeonato-disponivel" key={idCamp}>
                    <div>
                      <Tipografia variant="h3">{campeonato.nome}</Tipografia>
                      <div className="disponivel-info">
                        <span>
                          {campeonato.modalidade || campeonato.esporte}
                        </span>
                        <span>
                          📅 {campeonato.data_inicio || campeonato.dataInicio}
                        </span>
                        <span>📍 {campeonato.local}</span>
                      </div>
                    </div>
                    <div className="disponivel-acoes">
                      <Botao
                        onClick={() => participarCampeonato(campeonato)}
                        disabled={jaParticipa}
                      >
                        {jaParticipa ? "Participando" : "Participar"}
                      </Botao>
                    </div>
                  </div>
                );
              })}
            </section>
          </>
        )}

        {abaAtiva === "perfil" && <Perfil />}

        {abaAtiva === "calendario" && (
          <div>
            <Tipografia variant="h1">Calendário</Tipografia>
            <div style={{ color: "#94a3b8", marginTop: "10px" }}>
              Conteúdo do calendário em breve...
            </div>
          </div>
        )}

        {abaAtiva === "rankings" && (
          <div>
            <Tipografia variant="h1">Rankings</Tipografia>
            <div style={{ color: "#94a3b8", marginTop: "10px" }}>
              <Classificacao />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
