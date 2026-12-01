import { useEffect, useState } from "react";
import timesApi from "../../api/times";
import "./PainelAdm.css";

export default function Times({ campeonatosAdmin }) {
  const [times, setTimes] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  async function carregarTimesDoSupabase() {
    try {
      setCarregando(true);
      const idsCampeonatos = (campeonatosAdmin || []).map(
        (c) => c.id_campeonato,
      );

      if (idsCampeonatos.length === 0) {
        setTimes([]);
        setCarregando(false);
        return;
      }

      // Tenta buscar os times inscritos ou lista geral
      let todosOsTimes = [];
      if (timesApi.listarInscritos) {
        todosOsTimes = await timesApi.listarInscritos();
      } else if (timesApi.listar) {
        todosOsTimes = await timesApi.listar();
      }

      // Filtra apenas os times pertencentes aos campeonatos deste administrador
      const timesFiltrados = (todosOsTimes || []).filter((t) =>
        idsCampeonatos.includes(t.id_campeonato),
      );

      setTimes(timesFiltrados);
    } catch (err) {
      setErro("Erro ao carregar os times: " + err.message);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarTimesDoSupabase();
  }, [campeonatosAdmin]);

  return (
    <div className="admin-tela">
      <div className="conteudo-topo">
        <div>
          <h2>Times</h2>
          <p>Times inscritos nos seus campeonatos.</p>
        </div>
      </div>

      {erro && <p style={{ color: "#ef4444", marginBottom: "15px" }}>{erro}</p>}

      {carregando ? (
        <p style={{ color: "#94a3b8" }}>Carregando times...</p>
      ) : times.length === 0 ? (
        <div className="estado-vazio">
          <div className="estado-vazio-icone">👥</div>
          <h3>Nenhum time encontrado</h3>
          <p>Não há times inscritos nos campeonatos criados por si.</p>
        </div>
      ) : (
        <div className="lista-times">
          {times.map((item, index) => {
            const timeObj = item.time || item;
            return (
              <div className="time-card" key={timeObj.id_time || index}>
                <div className="time-icone">👥</div>

                <div className="time-dados">
                  <h3>{timeObj.nome}</h3>

                  <div className="time-info">
                    {timeObj.sigla && <span>🏷️ Sigla: {timeObj.sigla}</span>}
                    {timeObj.cidade && <span>📍 {timeObj.cidade}</span>}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
