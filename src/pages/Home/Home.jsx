import { useNavigate } from "react-router";

import Stack from "../../components/layout/Stack";
import Tipografia from "../../components/display/Tipografia";
import Etiqueta from "../../components/display/Etiqueta";

import "./Home.css";

export default function Home() {
  const navigate = useNavigate();
  return (
    <Stack gap="32px" classNameAdicional="home" justify="center" align="center">
      <div className="home-topo">
        <Tipografia variant="h1" align="center">
          Liga dos Campeonatos
        </Tipografia>

        <Tipografia color="muted" align="center" tamanho="32px">
          Gerencie e participe de campeonatos locais com facilidade. Organize
          torneios, acompanhe resultados e conecte-se com a comunidade.
        </Tipografia>
      </div>

      <Stack direction="row" gap="24px" justify="center" wrap="wrap">
        <div className="card-home">
          <div className="card-icone">
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M8 21h8" />
              <path d="M12 17v4" />
              <path d="M7 4h10v5a5 5 0 0 1-10 0V4z" />
              <path d="M7 6H4a3 3 0 0 0 3 3" />
              <path d="M17 6h3a3 3 0 0 1-3 3" />
            </svg>
          </div>

          <Tipografia variant="h3" color="default" align="center">
            Campeonatos Diversos
          </Tipografia>

          <p>
            Futebol, vôlei, basquete e muito mais. Encontre o campeonato
            perfeito para você.
          </p>
        </div>

        <div className="card-home">
          <div className="card-icone">
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="9" cy="7" r="4" />
              <path d="M3 21v-2a6 6 0 0 1 12 0v2" />
              <path d="M16 3.5a4 4 0 0 1 0 7" />
              <path d="M21 21v-2a6 6 0 0 0-4-5.65" />
            </svg>
          </div>

          <Tipografia variant="h3" color="default" align="center">
            Fácil Participação
          </Tipografia>

          <p>
            Inscreva-se em campeonatos com apenas alguns cliques e acompanhe sua
            jornada.
          </p>
        </div>

        <div className="card-home">
          <div className="card-icone">
            <svg
              width="42"
              height="42"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="14" cy="13" r="2" />

              <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.4 1.4-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1.1 1.6V20h-2v-.4a1.7 1.7 0 0 0-1.1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1-1.4-1.4.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.6-1.1H7v-2h.4a1.7 1.7 0 0 0 1.6-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1L10 7.4l.1.1a1.7 1.7 0 0 0 1.9.3A1.7 1.7 0 0 0 13 6.2V6h2v.2a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1 1.4 1.4-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1.1h.4v2h-.4a1.7 1.7 0 0 0-1.2 1.1Z" />
            </svg>
          </div>

          <Tipografia variant="h3" color="default" align="center">
            Gestão Profissional
          </Tipografia>

          <p>
            Ferramentas completas para administradores organizarem torneios de
            forma eficiente.
          </p>
        </div>
      </Stack>
      {/* Botões de acesso */}

      <div className="botoes-acesso">
        <button
          className="botao-home"
          onClick={() =>
            navigate("/login", {
              state: { tipo: "admin" },
            })
          }
        >
          Administrador
        </button>

        <button
          className="botao-home"
          onClick={() =>
            navigate("/login", {
              state: { tipo: "usuario" },
            })
          }
        >
          Usuário
        </button>
        <div className="botoes-home">{/* botões aqui */}</div>
      </div>
    </Stack>
  );
}
