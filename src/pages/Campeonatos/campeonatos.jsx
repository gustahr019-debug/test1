import { useEffect, useState } from "react";
import campeonatosApi from "../../api/campeonatos";
import "./Campeonatos.css"; // Estilos específicos ou reutilizados

export default function Campeonatos() {
  const [campeonatos, setCampeonatos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    async function carregarCampeonatos() {
      try {
        setCarregando(true);
        const dados = await campeonatosApi.listar();
        setCampeonatos(dados);
      } catch (err) {
        setErro("Erro ao carregar os campeonatos: " + err.message);
      } finally {
        setCarregando(false);
      }
    }

    carregarCampeonatos();
  }, []);

  return (
    <div className="container-campeonatos">
      <div className="topo-pagina">
        <h2>Campeonatos Disponíveis</h2>
        <p>Acompanhe as competições em andamento e abertas para inscrição.</p>
      </div>

      {carregando && (
        <p className="texto-carregando">A carregar campeonatos...</p>
      )}

      {erro && <p className="texto-erro">{erro}</p>}

      {!carregando && !erro && campeonatos.length === 0 && (
        <p className="texto-vazio">Nenhum campeonato encontrado no momento.</p>
      )}

      <div className="grade-campeonatos">
        {campeonatos.map((campeonato) => (
          <div
            className="card-campeonato-publico"
            key={campeonato.id_campeonato}
          >
            <div className="card-cabecalho">
              <h3>{campeonato.nome}</h3>
              <span className="badge-modalidade">{campeonato.modalidade}</span>
            </div>

            <p className="card-descricao">
              {campeonato.descricao || "Sem descrição informada."}
            </p>

            <div className="card-detalhes">
              <span>
                👥 Times: {campeonato.quantidade_times} / {campeonato.max_times}
              </span>
              <span>📅 Início: {campeonato.data_inicio}</span>
              <span>📍 Local: {campeonato.local}</span>
            </div>

            <div className="card-rodape">
              <span
                className={`status-campeonato status-${campeonato.status.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {campeonato.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
