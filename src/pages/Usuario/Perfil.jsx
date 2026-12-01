import React, { useEffect, useState } from "react";
import { supabase } from "../../api/http";
import { usuarioLogado, atualizarUsuarioSessao } from "../../api/sessao";

import Tipografia from "../../components/display/Tipografia";
import "./Perfil.css";

export default function Perfil() {
  const [usuario, setUsuario] = useState({});
  const [nome, setNome] = useState("");
  const [times, setTimes] = useState([]);

  const [estatisticas, setEstatisticas] = useState({
    partidas: 0,
    vitorias: 0,
  });

  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [mensagem, setMensagem] = useState("");

  useEffect(() => {
    carregarPerfil();
  }, []);

  async function carregarPerfil() {
    try {
      setCarregando(true);
      setMensagem("");

      // Recupera o usuário da sessão
      const sessao = usuarioLogado();

      if (!sessao) {
        throw new Error("Sessão não encontrada. Faça login novamente.");
      }

      // Busca os dados atualizados do usuário
      const { data: cadastro, error: cadastroError } = await supabase
        .from("usuario")
        .select("id_usuario, nome, email")
        .eq("id_usuario", sessao.id_usuario)
        .maybeSingle();

      if (cadastroError) throw cadastroError;

      if (!cadastro) {
        throw new Error("Cadastro do usuário não encontrado.");
      }

      setUsuario(cadastro);
      setNome(cadastro.nome || "");

      // Busca os times cadastrados pelo responsável
      const { data: listaTimes, error: timesError } = await supabase
        .from("time")
        .select("id_time, nome, cidade")
        .eq("id_usuario", cadastro.id_usuario);

      if (timesError) throw timesError;

      const lista = listaTimes || [];

      setTimes(lista);

      // Recupera os IDs dos times
      const ids = lista.map((time) => time.id_time);

      // Se não houver times, as estatísticas ficam zeradas
      if (ids.length === 0) {
        setEstatisticas({
          partidas: 0,
          vitorias: 0,
        });
        return;
      }

      // Busca as partidas dos times
      const { data: partidas, error: partidasError } = await supabase
        .from("partidas")
        .select("id_time_1, id_time_2, gols_1, gols_2, status")
        .or(`id_time_1.in.(${ids.join(",")}),id_time_2.in.(${ids.join(",")})`);

      if (partidasError) throw partidasError;

      // Considera somente partidas finalizadas
      const finalizadas = (partidas || []).filter(
        (partida) => partida.status?.toLowerCase() === "finalizada",
      );

      // Calcula as vitórias dos times cadastrados
      const vitorias = finalizadas.filter((partida) => {
        const time1Pertence = ids.includes(partida.id_time_1);
        const time2Pertence = ids.includes(partida.id_time_2);

        const golsTime1 = Number(partida.gols_1);
        const golsTime2 = Number(partida.gols_2);

        const venceuTime1 = time1Pertence && golsTime1 > golsTime2;
        const venceuTime2 = time2Pertence && golsTime2 > golsTime1;

        return venceuTime1 || venceuTime2;
      }).length;

      setEstatisticas({
        partidas: finalizadas.length,
        vitorias,
      });
    } catch (error) {
      console.error("Erro ao carregar perfil:", error);
      setMensagem(error.message);
    } finally {
      setCarregando(false);
    }
  }

  // Atualiza o nome do responsável
  async function salvarNome(e) {
    e.preventDefault();

    try {
      setSalvando(true);
      setMensagem("");

      const novoNome = nome.trim();

      if (!novoNome) {
        throw new Error("Informe seu nome.");
      }

      const { error } = await supabase
        .from("usuario")
        .update({ nome: novoNome })
        .eq("id_usuario", usuario.id_usuario);

      if (error) throw error;

      // Atualiza a sessão local
      atualizarUsuarioSessao({
        nome: novoNome,
      });

      setUsuario({
        ...usuario,
        nome: novoNome,
      });

      setMensagem("Nome atualizado com sucesso!");
    } catch (error) {
      console.error("Erro ao atualizar nome:", error);
      setMensagem(error.message);
    } finally {
      setSalvando(false);
    }
  }

  if (carregando) {
    return <p>Carregando perfil...</p>;
  }

  return (
    <main className="perfil-container">
      {/* Identificação do responsável */}
      <header className="perfil-header">
        <div className="perfil-avatar">
          {usuario.nome?.charAt(0).toUpperCase() || "U"}
        </div>

        <div className="perfil-identificacao">
          <Tipografia variant="h1">{usuario.nome || "Responsável"}</Tipografia>

          <p>{usuario.email || "E-mail não informado"}</p>
        </div>
      </header>

      {/* Mensagens */}
      {mensagem && <p className="perfil-mensagem">{mensagem}</p>}

      {/* Edição do nome */}
      <form className="perfil-form" onSubmit={salvarNome}>
        <label htmlFor="nome">Nome do responsável</label>

        <input
          id="nome"
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />

        <button type="submit" disabled={salvando}>
          {salvando ? "Salvando..." : "Salvar nome"}
        </button>
      </form>

      {/* Estatísticas */}
      <section className="perfil-section">
        <Tipografia variant="h2">Meu desempenho</Tipografia>

        <div className="perfil-estatisticas">
          <div>
            <strong>{times.length}</strong>
            <span>Times</span>
          </div>

          <div>
            <strong>{estatisticas.partidas}</strong>
            <span>Partidas</span>
          </div>

          <div>
            <strong>{estatisticas.vitorias}</strong>
            <span>Vitórias</span>
          </div>
        </div>
      </section>

      {/* Lista de times */}
      <section className="perfil-section">
        <Tipografia variant="h2">Meus times</Tipografia>

        {times.length === 0 ? (
          <p>Nenhum time cadastrado.</p>
        ) : (
          times.map((time) => (
            <div className="perfil-item" key={time.id_time}>
              <strong>{time.nome}</strong>

              <span>{time.cidade || "Cidade não informada"}</span>
            </div>
          ))
        )}
      </section>
    </main>
  );
}
