import { useEffect, useState } from "react";
import Botao from "../../components/inputs/Botao";
import partidasApi from "../../api/partidas";
import timesApi from "../../api/times";
import "./PainelAdm.css";

export default function Partidas({ campeonatosAdmin }) {
  const [partidas, setPartidas] = useState([]);
  const [times, setTimes] = useState([]);
  const [todosTimes, setTodosTimes] = useState([]);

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

  async function carregarTodosTimes() {
    try {
      if (timesApi.listar) {
        const dados = await timesApi.listar();
        setTodosTimes(dados || []);
      }
    } catch (err) {
      console.error("Erro ao carregar todos os times:", err);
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
  async function excluirPartida(idPartida) {
    if (!window.confirm("Tens a certeza que pretendes excluir esta partida?"))
      return;
    try {
      await partidasApi.excluir(idPartida);
      alert("Partida excluída com sucesso!");
      await carregarPartidas();
    } catch (err) {
      alert("Erro ao excluir partida: " + err.message);
    }
  }

  useEffect(() => {
    carregarPartidas();
    carregarTodosTimes();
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

  const idsCampeonatosAdmin = (campeonatosAdmin || []).map(
    (c) => c.id_campeonato,
  );

  // Filtra as partidas e garante que só mostra as que têm times válidos (sem "Tempo #")
  const partidasFiltradas = (partidas || []).filter((p) => {
    if (!p) return false;
    const pertenceAoAdmin = idsCampeonatosAdmin.includes(p.id_campeonato);
    if (!pertenceAoAdmin) return false;

    if (campeonato) {
      if (String(p.id_campeonato) !== String(campeonato)) return false;
    }

    // Opcional: Se quiseres ocultar partidas antigas órfãs que não têm os times associados
    const nome1 =
      p.time_1?.nome ||
      timesNormalizados.find((t) => String(t.id_time) === String(p.id_time_1))
        ?.nome;
    const nome2 =
      p.time_2?.nome ||
      timesNormalizados.find((t) => String(t.id_time) === String(p.id_time_2))
        ?.nome;

    return nome1 && nome2; // Só mostra se encontrar o nome de ambos os times
  });

  // Normaliza os dados caso venham dentro de .time ou diretamente no objeto
  const timesNormalizados = (times || [])
    .map((item) => item?.time || item)
    .filter((t) => t && t.id_time);

  // Função auxiliar para descobrir o nome do time na lista de partidas
  function obterNomeTime(idTime, objetoTime) {
    if (objetoTime?.nome) return objetoTime.nome;

    const encontradoNoCamp = timesNormalizados.find(
      (t) => String(t.id_time) === String(idTime),
    );
    if (encontradoNoCamp?.nome) return encontradoNoCamp.nome;

    const encontradoGeral = (todosTimes || [])
      .map((item) => item?.time || item)
      .find((t) => t && String(t.id_time) === String(idTime));
    if (encontradoGeral?.nome) return encontradoGeral.nome;

    return `Time #${idTime}`;
  }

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
              htmlFor="campeonato"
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
              id="campeonato"
              name="campeonato"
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
                htmlFor="timeCasa"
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
                id="timeCasa"
                name="timeCasa"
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
                {timesNormalizados
                  .filter((t) => String(t.id_time) !== String(timeVisitante))
                  .map((t) => (
                    <option key={t.id_time} value={t.id_time}>
                      {t.nome} {t.cidade ? `(${t.cidade})` : ""}
                    </option>
                  ))}
              </select>
            </div>

            {/* Time Visitante */}
            <div style={{ flex: 1 }}>
              <label
                htmlFor="timeVisitante"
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
                id="timeVisitante"
                name="timeVisitante"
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
                {timesNormalizados
                  .filter((t) => String(t.id_time) !== String(timeCasa))
                  .map((t) => (
                    <option key={t.id_time} value={t.id_time}>
                      {t.nome} {t.cidade ? `(${t.cidade})` : ""}
                    </option>
                  ))}
              </select>
            </div>
          </div>

          <div style={{ display: "flex", gap: "16px" }}>
            <div style={{ flex: 1 }}>
              <label
                htmlFor="dataHora"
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
                id="dataHora"
                name="dataHora"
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
                htmlFor="localPartida"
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
                id="localPartida"
                name="local"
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
              const globalTimes = (todosTimes || []).map(
                (item) => item?.time || item,
              );

              const nomeTime1 =
                partida.time_1?.nome ||
                globalTimes.find(
                  (t) => t && String(t.id_time) === String(partida.id_time_1),
                )?.nome ||
                timesNormalizados.find(
                  (t) => t && String(t.id_time) === String(partida.id_time_1),
                )?.nome ||
                `Time #${partida.id_time_1}`;

              const nomeTime2 =
                partida.time_2?.nome ||
                globalTimes.find(
                  (t) => t && String(t.id_time) === String(partida.id_time_2),
                )?.nome ||
                timesNormalizados.find(
                  (t) => t && String(t.id_time) === String(partida.id_time_2),
                )?.nome ||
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
                <div
                  key={partida.id_partida}
                  className="partida-item"
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div>
                    <strong>
                      {nomeTime1} <span style={{ color: "#ff6600" }}>vs</span>{" "}
                      {nomeTime2}
                    </strong>
                    <span>
                      📅 {dataFormatada} ·{" "}
                      {partida.local || "Estádio Municipal"}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => excluirPartida(partida.id_partida)}
                    style={{
                      backgroundColor: "#ef4444",
                      color: "#fff",
                      border: "none",
                      padding: "6px 12px",
                      borderRadius: "6px",
                      cursor: "pointer",
                      fontWeight: "600",
                      fontSize: "12px",
                      transition: "background 0.2s",
                    }}
                  >
                    Excluir
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
