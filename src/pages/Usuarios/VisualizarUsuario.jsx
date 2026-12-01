import { useNavigate, useParams } from "react-router";

import Ajuda from "../../components/display/Ajuda";
import Avatar from "../../components/display/Avatar";
import Divisor from "../../components/display/Divisor";
import Etiqueta from "../../components/display/Etiqueta";
import Logo from "../../components/display/Logo";
import Stack from "../../components/layout/Stack";
import Tipografia from "../../components/display/Tipografia";

import Botao from "../../components/inputs/Botao";

import "./VisualizarUsuario.css";

export default function VisualizarUsuario() {
  const { id } = useParams();

  const navigate = useNavigate();

  const usuario = {
    id: id,
    nome: "Marcos Augusto",
    email: "marcos@email.com",
    telefone: "(18) 99999-9999",
    cargo: "Desenvolvedor Frontend",
    status: "Ativo",
    bio: "Usuário responsável pelo gerenciamento do sistema.",
  };

  return (
    <Stack gap="24px" classNameAdicional="usuario-page">
      {/* Cabeçalho */}
      <header className="usuario-page-header">
        <Logo src="https://placehold.co/40x40" alt="Logo" />

        <Tipografia variant="h1">{"Usuário #" + id}</Tipografia>
      </header>

      <Divisor />

      {/* Conteúdo principal */}
      <main className="usuario-page-content">
        {/* Avatar + informações */}
        <Stack
          direction="row"
          gap="24px"
          align="center"
          classNameAdicional="usuario-card"
        >
          <Avatar initials="MA" size="lg" />

          <Stack gap="8px" classNameAdicional="usuario-card-info">
            <Tipografia variant="h1">{usuario.nome}</Tipografia>

            <Tipografia color="muted">{usuario.cargo}</Tipografia>

            <Etiqueta color="success">{usuario.status}</Etiqueta>
          </Stack>
        </Stack>

        <Divisor />

        {/* Dados */}
        <Stack gap="24px" classNameAdicional="usuario-dados">
          <Stack gap="8px">
            <Tipografia variant="h3">E-mail</Tipografia>

            <Ajuda content="Endereço de e-mail utilizado para login">
              <Tipografia>{usuario.email}</Tipografia>
            </Ajuda>
          </Stack>

          <Stack gap="8px">
            <Tipografia variant="h3">Telefone</Tipografia>

            <Tipografia>{usuario.telefone}</Tipografia>
          </Stack>

          <Stack gap="8px">
            <Tipografia variant="h3">Sobre</Tipografia>

            <Tipografia>{usuario.bio}</Tipografia>
          </Stack>
        </Stack>

        <Divisor />

        {/* Ações */}
        <Stack
          direction="row"
          gap="16px"
          justify="flex-end"
          classNameAdicional="usuario-acoes"
        >
          <Botao variant="secondary" onClick={() => navigate("/usuarios")}>
            Voltar
          </Botao>

          <Botao variant="primary" onClick={() => navigate(`/usuarios/${id}/editar`)}>
            Editar
          </Botao>
        </Stack>
      </main>
    </Stack>
  );
}
