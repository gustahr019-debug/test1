import { useEffect, useState } from "react";
import partidasApi from "../../api/partidas";
import timesApi from "../../api/times";

export default function RegistrarResultados({ campeonatosAdmin }) {
  const [partidas, setPartidas] = useState([]);
  const [times, setTimes] = useState([]);

  const [campeonatoSelecionado, setCampeonatoSelecionado] = useState("");
  const [idPartida, setIdPartida] = useState("");
  const [placar1, setPlacar1] = useState(0);
  const [placar2, setPlacar2] = useState(0);
  const [mensagem, setMensagem] = useState("");
  const [erro, setErro] = useState("");

  async function carregarDados() {
    try {
      const [listaPartidas, listaTimes] = await Promise.all([
        partidasApi.listar(),
        timesApi.listar(),
      ]);
      setPartidas(listaPartidas || []);
      setTimes(listaTimes || []);
    } catch (e) {
      setErro(e.message || "Erro ao carregar dados.");
    }
  }

  useEffect(() => {
    carregarDados();
  }, []);

  useEffect(() => {
    setIdPartida("");
    setPlacar1(0);
    setPlacar2(0);
  }, [campeonatoSelecionado]);

  function obterNomeTime(partida, lado) {
    const objTime = lado === 1 ? partida.time_1 : partida.time_2;
    const idTime = lado === 1 ? partida.id_time_1 : partida.id_time_2;

    return (
      objTime?.nome ||
      times.find((t) => String(t.id_time) === String(idTime))?.nome ||
      `Time #${idTime}`
    );
  }

  function obterTipoPontuacao(partida) {
    const modalidade = (
      partida?.campeonato?.modalidade ||
      (campeonatosAdmin || []).find(
        (c) => String(c.id_campeonato) === String(partida?.id_campeonato),
      )?.modalidade ||
      ""
    ).toLowerCase();

    if (modalidade.includes("vôlei") || modalidade.includes("volei"))
      return "Sets";
    if (
      modalidade.includes("basquete") ||
      modalidade.includes("handebol") ||
      modalidade.includes("tênis") ||
      modalidade.includes("tenis")
    ) {
      return "Pontos";
    }
    return "Gols";
  }

  const partidaSelecionada = partidas.find(
    (p) => String(p.id_partida) === String(idPartida),
  );

  function selecionarPartida(id) {
    setIdPartida(id);
    const encontrada = partidas.find(
      (p) => String(p.id_partida) === String(id),
    );
    if (encontrada) {
      setPlacar1(encontrada.gols_1 ?? 0);
      setPlacar2(encontrada.gols_2 ?? 0);
    } else {
      setPlacar1(0);
      setPlacar2(0);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErro("");
    setMensagem("");

    if (!campeonatoSelecionado) {
      setErro("Selecione um campeonato.");
      return;
    }

    if (!idPartida) {
      setErro("Selecione uma partida.");
      return;
    }

    try {
      await partidasApi.registrarResultado(idPartida, placar1, placar2);
      setMensagem("Placar registrado com sucesso!");
      setIdPartida("");
      setPlacar1(0);
      setPlacar2(0);
      await carregarDados();
    } catch (e) {
      setErro(e.message || "Erro ao registrar placar.");
    }
  }

  async function handleExcluirResultado(idPartidaExcluir) {
    if (
      !window.confirm(
        "Deseja realmente excluir este resultado? A partida voltará para pendentes.",
      )
    ) {
      return;
    }

    setErro("");
    setMensagem("");

    try {
      await partidasApi.limparResultado(idPartidaExcluir);
      setMensagem(
        "Resultado excluído! A partida voltou para a lista de pendentes.",
      );
      await carregarDados();
    } catch (e) {
      setErro(e.message || "Erro ao excluir resultado.");
    }
  }

  const partidasDoCampeonato = campeonatoSelecionado
    ? partidas.filter(
        (p) => String(p.id_campeonato) === String(campeonatoSelecionado),
      )
    : [];

  const partidasPendentes = partidasDoCampeonato.filter(
    (p) => p.status !== "Finalizada",
  );
  const partidasFinalizadas = partidasDoCampeonato.filter(
    (p) => p.status === "Finalizada",
  );
  const rotuloPonto = obterTipoPontuacao(partidaSelecionada);

  const estiloInput = {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ff6600",
    backgroundColor: "#0f172a",
    color: "#ffffff",
    fontSize: "15px",
    marginTop: "6px",
  };

  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "0 auto",
        padding: "24px",
        color: "#fff",
      }}
    >
      <h2
        style={{
          color: "#ff6600",
          marginBottom: "20px",
          textTransform: "uppercase",
        }}
      >
        Registrar Resultados
      </h2>

      {erro && (
        <div
          style={{
            padding: "12px",
            backgroundColor: "#450a0a",
            border: "1px solid #ef4444",
            borderRadius: "8px",
            marginBottom: "16px",
            color: "#fca5a5",
          }}
        >
          {erro}
        </div>
      )}

      {mensagem && (
        <div
          style={{
            padding: "12px",
            backgroundColor: "#052e16",
            border: "1px solid #22c55e",
            borderRadius: "8px",
            marginBottom: "16px",
            color: "#86efac",
          }}
        >
          {mensagem}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        style={{
          backgroundColor: "#111827",
          padding: "24px",
          borderRadius: "12px",
          border: "1px solid #ff6600",
          marginBottom: "32px",
        }}
      >
        <div style={{ marginBottom: "16px" }}>
          <label
            style={{ color: "#ff6600", fontWeight: "bold", display: "block" }}
          >
            1. Selecione o Campeonato
          </label>
          <select
            value={campeonatoSelecionado}
            onChange={(e) => setCampeonatoSelecionado(e.target.value)}
            style={estiloInput}
            required
          >
            <option value="" disabled>
              -- Selecione um campeonato --
            </option>
            {(campeonatosAdmin || []).map((c) => (
              <option key={c.id_campeonato} value={c.id_campeonato}>
                {c.nome} ({c.modalidade})
              </option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: "16px" }}>
          <label
            style={{ color: "#ff6600", fontWeight: "bold", display: "block" }}
          >
            2. Selecione a Partida Cadastrada
          </label>
          <select
            value={idPartida}
            onChange={(e) => selecionarPartida(e.target.value)}
            style={{
              ...estiloInput,
              opacity: campeonatoSelecionado ? 1 : 0.6,
            }}
            required
            disabled={!campeonatoSelecionado}
          >
            <option value="" disabled>
              {!campeonatoSelecionado
                ? "Primeiro selecione um campeonato acima"
                : "-- Escolha um confronto --"}
            </option>
            {partidasPendentes.map((p) => {
              const dataFmt = p.data_hora
                ? new Date(p.data_hora).toLocaleDateString("pt-BR")
                : "Sem data";
              return (
                <option key={p.id_partida} value={p.id_partida}>
                  {obterNomeTime(p, 1)} vs {obterNomeTime(p, 2)} ({dataFmt})
                </option>
              );
            })}
          </select>
        </div>

        {partidaSelecionada && (
          <div
            style={{
              display: "flex",
              gap: "20px",
              alignItems: "center",
              justifyContent: "space-between",
              backgroundColor: "#0f172a",
              padding: "16px",
              borderRadius: "8px",
              marginBottom: "20px",
              border: "1px solid #1e293b",
            }}
          >
            <div style={{ flex: 1 }}>
              <label style={{ color: "#cbd5e1", fontSize: "14px" }}>
                {obterNomeTime(partidaSelecionada, 1)} ({rotuloPonto})
              </label>
              <input
                type="number"
                min="0"
                value={placar1}
                onChange={(e) => setPlacar1(e.target.value)}
                style={{
                  ...estiloInput,
                  textAlign: "center",
                  fontSize: "20px",
                  fontWeight: "bold",
                }}
                required
              />
            </div>

            <strong
              style={{ color: "#ff6600", fontSize: "22px", marginTop: "20px" }}
            >
              X
            </strong>

            <div style={{ flex: 1 }}>
              <label style={{ color: "#cbd5e1", fontSize: "14px" }}>
                {obterNomeTime(partidaSelecionada, 2)} ({rotuloPonto})
              </label>
              <input
                type="number"
                min="0"
                value={placar2}
                onChange={(e) => setPlacar2(e.target.value)}
                style={{
                  ...estiloInput,
                  textAlign: "center",
                  fontSize: "20px",
                  fontWeight: "bold",
                }}
                required
              />
            </div>
          </div>
        )}

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "14px",
            backgroundColor: "#ff6600",
            color: "#000",
            fontWeight: "bold",
            fontSize: "16px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Salvar Resultado
        </button>
      </form>

      {/* PARTIDAS FINALIZADAS */}
      {campeonatoSelecionado && (
        <>
          <h3
            style={{
              color: "#ff6600",
              marginBottom: "16px",
              textTransform: "uppercase",
            }}
          >
            Partidas Finalizadas deste Campeonato
          </h3>

          {partidasFinalizadas.length === 0 ? (
            <p style={{ color: "#94a3b8" }}>
              Nenhuma partida finalizada ainda neste campeonato.
            </p>
          ) : (
            <div
              style={{ display: "flex", flexDirection: "column", gap: "10px" }}
            >
              {partidasFinalizadas.map((p) => (
                <div
                  key={p.id_partida}
                  className="partida-item"
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "14px 18px",
                    backgroundColor: "#111827",
                    borderRadius: "8px",
                    border: "1px solid #1e293b",
                    gap: "12px",
                  }}
                >
                  <div>
                    <strong style={{ fontSize: "16px" }}>
                      {obterNomeTime(p, 1)}{" "}
                      <span style={{ color: "#ff6600", margin: "0 6px" }}>
                        {p.gols_1} x {p.gols_2}
                      </span>{" "}
                      {obterNomeTime(p, 2)}
                    </strong>
                    <span
                      style={{
                        color: "#94a3b8",
                        fontSize: "14px",
                        marginLeft: "10px",
                      }}
                    >
                      📍 {p.local || "Estádio Municipal"}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleExcluirResultado(p.id_partida)}
                    style={{
                      padding: "6px 12px",
                      backgroundColor: "transparent",
                      color: "#f87171",
                      border: "1px solid #ef4444",
                      borderRadius: "6px",
                      fontSize: "13px",
                      fontWeight: "bold",
                      cursor: "pointer",
                    }}
                  >
                    Excluir
                  </button>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
