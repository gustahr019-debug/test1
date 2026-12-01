import { useEffect, useState, useMemo, useCallback } from "react";
import partidasApi from "../../api/partidas";
import timesApi from "../../api/times";
import campeonatosApi from "../../api/campeonatos";

export default function Classificacao() {
  const [campeonatos, setCampeonatos] = useState([]);
  const [campeonatoSelecionado, setCampeonatoSelecionado] = useState("");
  const [partidas, setPartidas] = useState([]);
  const [times, setTimes] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  const carregarDados = useCallback(async () => {
    setCarregando(true);
    setErro("");
    try {
      const [listaCamp, listaPartidas, listaTimes] = await Promise.all([
        campeonatosApi.listar(),
        partidasApi.listar(),
        timesApi.listar(),
      ]);

      setCampeonatos(listaCamp || []);
      setPartidas(listaPartidas || []);
      setTimes(listaTimes || []);

      if (listaCamp && listaCamp.length > 0) {
        setCampeonatoSelecionado(
          (atual) => atual || String(listaCamp[0].id_campeonato),
        );
      }
    } catch (e) {
      setErro(e.message || "Erro ao carregar classificação.");
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    carregarDados();
  }, [carregarDados]);

  const tabela = useMemo(() => {
    const mapaTimes = {};

    const garantirTime = (idTime, nomeFallback) => {
      const chave = String(idTime);
      if (!mapaTimes[chave]) {
        const timeEncontrado = times.find((t) => String(t.id_time) === chave);
        mapaTimes[chave] = {
          id_time: idTime,
          nome: timeEncontrado?.nome || nomeFallback || `Time #${idTime}`,
          pontos: 0,
          jogos: 0,
          vitorias: 0,
          empates: 0,
          derrotas: 0,
          golsPro: 0,
          golsContra: 0,
          saldoGols: 0,
        };
      }
      return mapaTimes[chave];
    };

    const partidasDoCampeonato = partidas.filter(
      (p) =>
        !campeonatoSelecionado ||
        String(p.id_campeonato) === String(campeonatoSelecionado),
    );

    partidasDoCampeonato.forEach((p) => {
      if (p.id_time_1) garantirTime(p.id_time_1, p.time_1?.nome);
      if (p.id_time_2) garantirTime(p.id_time_2, p.time_2?.nome);
    });

    partidasDoCampeonato
      .filter((p) => p.status === "Finalizada")
      .forEach((p) => {
        const t1 = garantirTime(p.id_time_1, p.time_1?.nome);
        const t2 = garantirTime(p.id_time_2, p.time_2?.nome);

        const g1 = Number(p.gols_1 ?? 0);
        const g2 = Number(p.gols_2 ?? 0);

        t1.jogos += 1;
        t2.jogos += 1;

        t1.golsPro += g1;
        t1.golsContra += g2;

        t2.golsPro += g2;
        t2.golsContra += g1;

        if (g1 > g2) {
          t1.pontos += 3;
          t1.vitorias += 1;
          t2.derrotas += 1;
        } else if (g2 > g1) {
          t2.pontos += 3;
          t2.vitorias += 1;
          t1.derrotas += 1;
        } else {
          t1.pontos += 1;
          t2.pontos += 1;
          t1.empates += 1;
          t2.empates += 1;
        }

        t1.saldoGols = t1.golsPro - t1.golsContra;
        t2.saldoGols = t2.golsPro - t2.golsContra;
      });

    return Object.values(mapaTimes).sort((a, b) => {
      if (b.pontos !== a.pontos) return b.pontos - a.pontos;
      if (b.vitorias !== a.vitorias) return b.vitorias - a.vitorias;
      if (b.saldoGols !== a.saldoGols) return b.saldoGols - a.saldoGols;
      return b.golsPro - a.golsPro;
    });
  }, [partidas, times, campeonatoSelecionado]);

  const campeonatoAtual = campeonatos.find(
    (c) => String(c.id_campeonato) === String(campeonatoSelecionado),
  );

  const coresAvatar = [
    "#f97316",
    "#a855f7",
    "#10b981",
    "#3b82f6",
    "#ec4899",
    "#eab308",
  ];
  const obterCorAvatar = (index) => coresAvatar[index % coresAvatar.length];

  return (
    <div
      style={{
        maxWidth: "960px",
        margin: "0 auto",
        padding: "16px",
        color: "#f8fafc",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
          marginBottom: "20px",
        }}
      >
        {campeonatos.length > 0 ? (
          <select
            value={campeonatoSelecionado}
            onChange={(e) => setCampeonatoSelecionado(e.target.value)}
            style={{
              padding: "10px 14px",
              borderRadius: "8px",
              border: "1px solid #1e293b",
              backgroundColor: "#0d1424",
              color: "#f8fafc",
              fontSize: "14px",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            {campeonatos.map((c) => (
              <option key={c.id_campeonato} value={c.id_campeonato}>
                {c.nome}
              </option>
            ))}
          </select>
        ) : (
          <div />
        )}

        <button
          type="button"
          onClick={carregarDados}
          disabled={carregando}
          style={{
            padding: "8px 14px",
            backgroundColor: "#0d1424",
            color: "#94a3b8",
            border: "1px solid #1e293b",
            borderRadius: "8px",
            fontSize: "13px",
            fontWeight: "600",
            cursor: carregando ? "not-allowed" : "pointer",
          }}
        >
          {carregando ? "A atualizar..." : "↻ Atualizar"}
        </button>
      </div>

      {erro && (
        <div
          style={{
            padding: "12px 16px",
            backgroundColor: "#450a0a",
            border: "1px solid #ef4444",
            borderRadius: "8px",
            marginBottom: "16px",
            color: "#fca5a5",
            fontSize: "14px",
          }}
        >
          {erro}
        </div>
      )}

      <div
        style={{
          backgroundColor: "#0d1424",
          borderRadius: "12px",
          border: "1px solid #1e293b",
          padding: "24px",
          overflowX: "auto",
        }}
      >
        <h2
          style={{
            color: "#f8fafc",
            fontSize: "22px",
            fontWeight: "700",
            marginTop: 0,
            marginBottom: "24px",
          }}
        >
          {campeonatoAtual?.nome || "Classificação Geral"}
        </h2>

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            textAlign: "center",
          }}
        >
          <thead>
            <tr
              style={{
                color: "#94a3b8",
                fontSize: "12px",
                fontWeight: "700",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
              }}
            >
              <th style={{ padding: "12px 16px", width: "40px" }}>#</th>
              <th style={{ padding: "12px 16px", textAlign: "left" }}>TIME</th>
              <th style={{ padding: "12px 12px" }}>J</th>
              <th style={{ padding: "12px 12px" }}>V</th>
              <th style={{ padding: "12px 12px" }}>E</th>
              <th style={{ padding: "12px 12px" }}>D</th>
              <th style={{ padding: "12px 12px" }}>GP</th>
              <th style={{ padding: "12px 12px" }}>GC</th>
              <th style={{ padding: "12px 12px" }}>GD</th>
              <th style={{ padding: "12px 16px" }}>PTS</th>
            </tr>
          </thead>

          <tbody>
            {carregando ? (
              <tr>
                <td colSpan="10" style={{ padding: "32px", color: "#64748b" }}>
                  A carregar tabela...
                </td>
              </tr>
            ) : tabela.length === 0 ? (
              <tr>
                <td colSpan="10" style={{ padding: "32px", color: "#64748b" }}>
                  Nenhuma equipa ou partida encontrada neste campeonato.
                </td>
              </tr>
            ) : (
              tabela.map((time, index) => {
                const ehLider = index === 0;
                const inicial = (time.nome || "?").charAt(0).toUpperCase();

                return (
                  <tr
                    key={time.id_time}
                    style={{
                      backgroundColor: ehLider ? "#1e1f26" : "transparent",
                      borderBottom: "1px solid #1e293b",
                    }}
                  >
                    <td
                      style={{
                        padding: "16px",
                        fontWeight: "700",
                        fontSize: "14px",
                        color: ehLider ? "#ff6600" : "#64748b",
                        borderLeft: ehLider
                          ? "3px solid #ff6600"
                          : "3px solid transparent",
                      }}
                    >
                      {index + 1}
                    </td>

                    <td style={{ padding: "16px", textAlign: "left" }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "14px",
                        }}
                      >
                        <span
                          style={{
                            width: "34px",
                            height: "34px",
                            borderRadius: "50%",
                            backgroundColor: obterCorAvatar(index),
                            color: "#ffffff",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontWeight: "700",
                            fontSize: "14px",
                            flexShrink: 0,
                          }}
                        >
                          {inicial}
                        </span>
                        <span
                          style={{
                            fontWeight: "600",
                            fontSize: "15px",
                            color: "#f8fafc",
                          }}
                        >
                          {time.nome}
                        </span>
                      </div>
                    </td>

                    <td
                      style={{
                        padding: "16px 12px",
                        color: "#94a3b8",
                        fontSize: "14px",
                      }}
                    >
                      {time.jogos}
                    </td>
                    <td
                      style={{
                        padding: "16px 12px",
                        color: "#94a3b8",
                        fontSize: "14px",
                      }}
                    >
                      {time.vitorias}
                    </td>
                    <td
                      style={{
                        padding: "16px 12px",
                        color: "#94a3b8",
                        fontSize: "14px",
                      }}
                    >
                      {time.empates}
                    </td>
                    <td
                      style={{
                        padding: "16px 12px",
                        color: "#94a3b8",
                        fontSize: "14px",
                      }}
                    >
                      {time.derrotas}
                    </td>
                    <td
                      style={{
                        padding: "16px 12px",
                        color: "#94a3b8",
                        fontSize: "14px",
                      }}
                    >
                      {time.golsPro}
                    </td>
                    <td
                      style={{
                        padding: "16px 12px",
                        color: "#94a3b8",
                        fontSize: "14px",
                      }}
                    >
                      {time.golsContra}
                    </td>
                    <td
                      style={{
                        padding: "16px 12px",
                        color: "#94a3b8",
                        fontSize: "14px",
                      }}
                    >
                      {time.saldoGols}
                    </td>

                    <td
                      style={{
                        padding: "16px",
                        fontWeight: "700",
                        fontSize: "15px",
                        color: "#ff6600",
                      }}
                    >
                      {time.pontos}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Legenda das siglas */}
      <div
        style={{
          marginTop: "14px",
          padding: "12px 16px",
          backgroundColor: "#0d1424",
          borderRadius: "8px",
          border: "1px solid #1e293b",
          display: "flex",
          flexWrap: "wrap",
          gap: "16px",
          fontSize: "12px",
          color: "#94a3b8",
        }}
      >
        <span>
          <strong style={{ color: "#f8fafc" }}>J:</strong> Jogos
        </span>
        <span>
          <strong style={{ color: "#f8fafc" }}>V:</strong> Vitórias
        </span>
        <span>
          <strong style={{ color: "#f8fafc" }}>E:</strong> Empates
        </span>
        <span>
          <strong style={{ color: "#f8fafc" }}>D:</strong> Derrotas
        </span>
        <span>
          <strong style={{ color: "#f8fafc" }}>GP:</strong> Gols Pró
        </span>
        <span>
          <strong style={{ color: "#f8fafc" }}>GC:</strong> Gols Contra
        </span>
        <span>
          <strong style={{ color: "#f8fafc" }}>GD:</strong> Saldo de Gols
        </span>
        <span>
          <strong style={{ color: "#ff6600" }}>PTS:</strong> Pontos
        </span>
      </div>
    </div>
  );
}
