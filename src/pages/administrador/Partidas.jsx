import { useEffect, useState } from "react";
import Botao from "../../components/inputs/Botao";
import partidasApi from "../../api/partidas";
import timesApi from "../../api/times";
import "./PainelAdm.css";

export default function Partidas({ campeonatosAdmin }) {
  const [partidas, setPartidas] = useState([]);
  const [times, setTimes] = useState([]);

  const [timeCasa, setTimeCasa] = useState("");
  const [timeVisitante, setTimeVisitante] = useState("");
  const [dataHora, setDataHora] = useState("");
  const [local, setLocal] = useState("");
  const [campeonato, setCampeonato] = useState("");

  async function carregarPartidas() {
    try {
      const dados = await partidasApi.listar();
      setPartidas(dados || []);
    } catch (err) {
      console.error("Erro ao carregar partidas:", err);
    }
  }

  async function carregarTimes() {
    if (!campeonato) {
      setTimes([]);
      return;
    }
    try {
      const dados = await timesApi.listarPorCampeonato(campeonato);
      setTimes(dados || []);
    } catch (err) {
      console.error("Erro ao carregar Times:", err);
    }
  }

  useEffect(() => {
    carregarPartidas();
  }, []);

  useEffect(() => {
    carregarTimes();
    setTimeCasa("");
    setTimeVisitante("");
  }, [campeonato]);

  async function criarPartida(e) {
    e.preventDefault();
    if (!campeonato || !timeCasa || !timeVisitante || !dataHora) {
      alert("Preencha todos os campos obrigatórios da partida.");
      return;
    }

    try {
      await partidasApi.criar({
        id_campeonato: campeonato,
        id_time_1: timeCasa,
        id_time_2: timeVisitante,
        data_hora: dataHora,
        local: local || "Estádio Municipal",
        gols_1: 0,
        gols_2: 0,
        status: "Pendente",
      });

      alert("Partida criada com sucesso!");
      setTimeCasa("");
      setTimeVisitante("");
      setDataHora("");
      setLocal("");
      setCampeonato("");
      await carregarPartidas();
    } catch (err) {
      alert("Erro ao criar partida: " + err.message);
    }
  }

  // Extrai os IDs dos campeonatos deste admin
  const idsCampeonatosAdmin = (campeonatosAdmin || []).map(
    (c) => c.id_campeonato,
  );

  // Filtra as partidas: mostra apenas as que pertencem aos campeonatos deste admin
  const partidasFiltradas = (partidas || []).filter((p) => {
    if (!p) return false;
    const pertenceAoAdmin = idsCampeonatosAdmin.includes(p.id_campeonato);
    if (!pertenceAoAdmin) return false;

    if (campeonato) {
      return String(p.id_campeonato) === String(campeonato);
    }
    return true;
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "25px",
        maxWidth: "800px",
      }}
    >
      <div>
        <h2 style={{ fontSize: "24px", color: "#ffffff", marginBottom: "6px" }}>
          Gerenciar Partidas
        </h2>
        <p style={{ color: "#94a3b8", fontSize: "14px" }}>
          Cadastre novos confrontos e visualize os agendados por campeonato.
        </p>
      </div>

      {/* FORMULÁRIO PARA CRIAR PARTIDA */}
      <section
        style={{
          backgroundColor: "#0b131e",
          border: "1px solid #1e293b",
          padding: "24px",
          borderRadius: "12px",
        }}
      >
        <h3
          style={{
            color: "#f97316",
            fontSize: "15px",
            marginBottom: "16px",
            textTransform: "uppercase",
            letterSpacing: "0.5px",
          }}
        >
          Criar Nova Partida
        </h3>

        <form
          onSubmit={criarPartida}
          style={{ display: "flex", flexDirection: "column", gap: "16px" }}
        >
          <div>
            <label
              style={{
                display: "block",
                color: "#94a3b8",
                fontSize: "12px",
                marginBottom: "6px",
                textTransform: "uppercase",
              }}
            >
              Campeonato
            </label>
            <select
              value={campeonato}
              onChange={(e) => setCampeonato(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                backgroundColor: "#1e293b",
                color: "#fff",
                border: "1px solid #334155",
                borderRadius: "8px",
                outline: "none",
              }}
            >
              <option value="" disabled>
                Selecione um campeonato
              </option>
              {(campeonatosAdmin || []).map((camp) => (
                <option key={camp.id_campeonato} value={camp.id_campeonato}>
                  {camp.nome} ({camp.modalidade})
                </option>
              ))}
            </select>
          </div>

          <div style={{ display: "flex", gap: "16px" }}>
            {/* Time da Casa */}
            <div style={{ flex: 1 }}>
              <label
                style={{
                  display: "block",
                  color: "#94a3b8",
                  fontSize: "12px",
                  marginBottom: "6px",
                  textTransform: "uppercase",
                }}
              >
                Time da Casa
              </label>
              <select
                value={timeCasa}
                onChange={(e) => setTimeCasa(e.target.value)}
                disabled={!campeonato}
                style={{
                  width: "100%",
                  padding: "10px",
                  backgroundColor: "#1e293b",
                  color: "#fff",
                  border: "1px solid #334155",
                  borderRadius: "8px",
                  outline: "none",
                  opacity: campeonato ? 1 : 0.5,
                }}
              >
                <option value="" disabled>
                  Selecione um time
                </option>
                {(times || [])
                  .filter(
                    (item) =>
                      item?.time &&
                      String(item.time.id_time) !== String(timeVisitante),
                  )
                  .map((item) => (
                    <option key={item.time.id_time} value={item.time.id_time}>
                      {item.time.nome} ({item.time.cidade})
                    </option>
                  ))}
              </select>
            </div>

            {/* Time Visitante */}
            <div style={{ flex: 1 }}>
              <label
                style={{
                  display: "block",
                  color: "#94a3b8",
                  fontSize: "12px",
                  marginBottom: "6px",
                  textTransform: "uppercase",
                }}
              >
                Time Visitante
              </label>
              <select
                value={timeVisitante}
                onChange={(e) => setTimeVisitante(e.target.value)}
                disabled={!campeonato}
                style={{
                  width: "100%",
                  padding: "10px",
                  backgroundColor: "#1e293b",
                  color: "#fff",
                  border: "1px solid #334155",
                  borderRadius: "8px",
                  outline: "none",
                  opacity: campeonato ? 1 : 0.5,
                }}
              >
                <option value="" disabled>
                  Selecione um time
                </option>
                {(times || [])
                  .filter(
                    (item) =>
                      item?.time &&
                      String(item.time.id_time) !== String(timeCasa),
                  )
                  .map((item) => (
                    <option key={item.time.id_time} value={item.time.id_time}>
                      {item.time.nome} ({item.time.cidade})
                    </option>
                  ))}
              </select>
            </div>
          </div>

          <div style={{ display: "flex", gap: "16px" }}>
            <div style={{ flex: 1 }}>
              <label
                style={{
                  display: "block",
                  color: "#94a3b8",
                  fontSize: "12px",
                  marginBottom: "6px",
                  textTransform: "uppercase",
                }}
              >
                Data e Hora
              </label>
              <input
                type="datetime-local"
                value={dataHora}
                onChange={(e) => setDataHora(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px",
                  backgroundColor: "#1e293b",
                  color: "#fff",
                  border: "1px solid #334155",
                  borderRadius: "8px",
                  outline: "none",
                }}
              />
            </div>
            <div style={{ flex: 1 }}>
              <label
                style={{
                  display: "block",
                  color: "#94a3b8",
                  fontSize: "12px",
                  marginBottom: "6px",
                  textTransform: "uppercase",
                }}
              >
                Local
              </label>
              <input
                type="text"
                placeholder="Ex: Estádio Municipal"
                value={local}
                onChange={(e) => setLocal(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px",
                  backgroundColor: "#1e293b",
                  color: "#fff",
                  border: "1px solid #334155",
                  borderRadius: "8px",
                  outline: "none",
                }}
              />
            </div>
          </div>

          <div>
            <Botao
              type="submit"
              style={{
                backgroundColor: "#f97316",
                color: "#fff",
                border: "none",
                padding: "12px 24px",
                borderRadius: "8px",
                fontWeight: "600",
                cursor: "pointer",
              }}
            >
              Cadastrar Partida
            </Botao>
          </div>
        </form>
      </section>

      {/* LISTA DE PARTIDAS CADASTRADAS */}
      <section
        style={{
          backgroundColor: "#0b131e",
          border: "1px solid #1e293b",
          padding: "24px",
          borderRadius: "12px",
        }}
      >
        <h3
          style={{
            color: "#f97316",
            fontSize: "15px",
            marginBottom: "16px",
            textTransform: "uppercase",
            letterSpacing: "0.5px",
          }}
        >
          {campeonato
            ? "Partidas Agendadas para este Campeonato"
            : "Partidas Agendadas dos Seus Campeonatos"}
        </h3>

        {partidasFiltradas.length === 0 ? (
          <p style={{ color: "#94a3b8", fontSize: "14px" }}>
            Nenhuma partida encontrada para os seus campeonatos.
          </p>
        ) : (
          <div
            style={{ display: "flex", flexDirection: "column", gap: "12px" }}
          >
            {partidasFiltradas.map((partida) => {
              const nomeTime1 =
                partida.time_1?.nome ||
                times.find(
                  (t) =>
                    t?.time &&
                    String(t.time.id_time) === String(partida.id_time_1),
                )?.time?.nome ||
                `Time #${partida.id_time_1}`;

              const nomeTime2 =
                partida.time_2?.nome ||
                times.find(
                  (t) =>
                    t?.time &&
                    String(t.time.id_time) === String(partida.id_time_2),
                )?.time?.nome ||
                `Time #${partida.id_time_2}`;

              const dataFormatada = partida.data_hora
                ? new Date(partida.data_hora).toLocaleString("pt-BR", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })
                : "Data a definir";

              return (
                <div key={partida.id_partida} className="partida-item">
                  <strong>
                    {nomeTime1} <span style={{ color: "#ff6600" }}>vs</span>{" "}
                    {nomeTime2}
                  </strong>
                  <span>
                    📅 {dataFormatada} · {partida.local || "Estádio Municipal"}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
