import { Link } from "react-router";

// Pega os dados como se estivessem vindo do banco de dados/backend
import { usuarios } from "../../data/usuarios";

// Outros componentes utilizados na tela
import Tipografia from "../../components/display/Tipografia";
import Botao from "../../components/inputs/Botao";
import Stack from "../../components/layout/Stack";

// Todos os componentes utilizados para exibir a tabela
import Tabela from "../../components/display/Tabela/Tabela";
import CabecalhoTabela from "../../components/display/Tabela/CabecalhoTabela";
import CorpoTabela from "../../components/display/Tabela/CorpoTabela";
import LinhaTabela from "../../components/display/Tabela/LinhaTabela";
import CelulaTabela from "../../components/display/Tabela/CelulaTabela";
import CabecalhoColunaTabela from "../../components/display/Tabela/CabecalhoColunaTabela";

export default function ListaUsuarios() {
  return (
    <Stack gap="24px">
      <Tipografia variant="h1">Usuários</Tipografia>

      <Tabela>
        <CabecalhoTabela>
          <LinhaTabela>
            <CabecalhoColunaTabela>Nome</CabecalhoColunaTabela>

            <CabecalhoColunaTabela>Idade</CabecalhoColunaTabela>

            <CabecalhoColunaTabela>País</CabecalhoColunaTabela>

            <CabecalhoColunaTabela>Ações</CabecalhoColunaTabela>
          </LinhaTabela>
        </CabecalhoTabela>

        <CorpoTabela>
          {usuarios.map((usuario) => (
            <LinhaTabela key={usuario.id}>
              <CelulaTabela>{usuario.nome}</CelulaTabela>

              <CelulaTabela>{usuario.idade}</CelulaTabela>

              <CelulaTabela>{usuario.pais}</CelulaTabela>

              <CelulaTabela>
                <Stack direction="row" gap="8px">
                  <Link to={`/usuarios/${usuario.id}`}>
                    <Botao>Ver</Botao>
                  </Link>

                  <Link to={`/usuarios/${usuario.id}/editar`}>
                    <Botao variant="secondary">Editar</Botao>
                  </Link>
                </Stack>
              </CelulaTabela>
            </LinhaTabela>
          ))}
        </CorpoTabela>
      </Tabela>
    </Stack>
  );
}
