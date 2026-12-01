import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import Tipografia from "../../components/display/Tipografia";
import partidasApi from "../../api/partidas";
import "./MeusCampeonatos.css";

export default function Calendario() {
  const navigate = useNavigate();
  const [partidas, setPartidas] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    async function carregarCalendario() {
      try {
        setCarregando(true);
        const dados = await partidasApi.listar();
        setPartidas(dados || []);
      } catch (err) {
        console.error("Erro ao carregar calendário:", err);
      } finally {
        setCarregando(false);
      }
    }
    carregarCalendario();
  }, []);

  return (
    <div className="usuario-page">
      <aside className="usuario-sidebar">
        <button
          className="usuario-voltar"
          onClick={() => navigate("/meus-campeonatos")}
        >
          ← Voltar
        </button>
        <nav>
          <button
            className="usuario-menu-item"
            onClick={() => navigate("/meus-campeonatos")}
          >
            <span>🏆</span> <span>Campeonatos</span>
          </button>
          <button
            className="usuario-menu-item"
            onClick={() => navigate("/perfil")}
          >
            <span>♙</span> <span>Meu Perfil</span>
          </button>
          <button className="usuario-menu-item ativo">
            <span>▣</span> <span>Calendário</span>
          </button>
          <button
            className="usuario-menu-item"
            onClick={() => navigate("/classificacao")}
          >
            <span>▤</span> <span>Rankings</span>
          </button>
        </nav>
      </aside>

      <main className="usuario-content">
        <header className="usuario-header">
          <div>
            <Tipografia variant="h1">Calendário de Jogos</Tipografia>
            <p>Acompanhe as datas, horários e locais de todas as partidas.</p>
          </div>
        </header>

        <section className="usuario-section">
          {carregando ? (
            <p style={{ color: "#94a3b8" }}>Carregando calendário...</p>
          ) : partidas.length === 0 ? (
            <p style={{ color: "#94a3b8" }}>
              Nenhuma partida agendada no momento.
            </p>
          ) : (
            <div style={{ display: "grid", gap: "15px" }}>
              {partidas.map((p) => (
                <div
                  key={p.id_partida || p.id}
                  style={{
                    background: "#0D1B2B",
                    border: "1px solid #1e293b",
                    padding: "16px",
                    borderRadius: "10px",
                  }}
                >
                  <strong>
                    {p.time_a?.nome || p.timeANome || "Time A"} vs{" "}
                    {p.time_b?.nome || p.timeBNome || "Time B"}
                  </strong>
                  <p
                    style={{
                      color: "#94a3b8",
                      fontSize: "13px",
                      marginTop: "6px",
                    }}
                  >
                    📅 {p.data} | 🕐 {p.horario} | 📍 {p.local}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
