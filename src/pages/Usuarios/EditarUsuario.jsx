import { useState } from "react";

import Stack from "../../components/layout/Stack";

import Logo from "../../components/display/Logo";
import Tipografia from "../../components/display/Tipografia";
import Divisor from "../../components/display/Divisor";
import Etiqueta from "../../components/display/Etiqueta";
import Avatar from "../../components/display/Avatar";
import Ajuda from "../../components/display/Ajuda";

import CampoTexto from "../../components/inputs/CampoTexto";
import CampoNumero from "../../components/inputs/CampoNumero";
import CampoSelecao from "../../components/inputs/CampoSelecao";
import BotaoRadio from "../../components/inputs/BotaoRadio";
import CaixaSelecao from "../../components/inputs/CaixaSelecao";
import Interruptor from "../../components/inputs/Interruptor";
import Botao from "../../components/inputs/Botao";

import "./EditarUsuario.css";

export default function EditarUsuario() {
  const [formData, setFormData] = useState({
    nome: "Marcos Augusto",
    email: "marcos@email.com",
    idade: 25,
    pais: "Brasil",
    genero: "masculino",
    ativo: true,
    admin: true,
  });

  function handleChange(event) {
    const { name, value, checked, type } = event.target;

    setFormData((previousState) => ({
      ...previousState,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    alert(`
Nome: ${formData.nome}
E-mail: ${formData.email}
Idade: ${formData.idade}
País: ${formData.pais}
Gênero: ${formData.genero}
Administrador: ${formData.admin ? "Sim" : "Não"}
Usuário ativo: ${formData.ativo ? "Sim" : "Não"}
    `);
  }

  return (
    <Stack gap="24px" classNameAdicional="editar-usuario-page">
      {/* Cabeçalho */}
      <header className="editar-usuario-header">
        <Logo
          src="https://placehold.co/40x40"
          alt="Logo"
          text="Sistema de Usuários"
        />

        <Etiqueta color="warning">Edição</Etiqueta>
      </header>

      <Divisor />

      {/* Conteúdo */}
      <form onSubmit={handleSubmit}>
        <Stack gap="24px" classNameAdicional="editar-usuario-form">
          {/* Título */}
          <Stack gap="8px">
            <Tipografia variant="h1">Editar Usuário</Tipografia>

            <Tipografia color="muted">Atualize os dados do usuário.</Tipografia>
          </Stack>

          <Divisor />

          {/* Avatar */}
          <Stack direction="row" align="center" gap="16px">
            <Avatar initials="MA" size="lg" />

            <Stack gap="4px">
              <Tipografia variant="h3">Foto de Perfil</Tipografia>

              <Tipografia color="muted">Avatar atual do usuário.</Tipografia>
            </Stack>
          </Stack>

          <Divisor />

          {/* Campos */}
          <CampoTexto
            label="Nome"
            name="nome"
            value={formData.nome}
            onChange={handleChange}
            placeholder="Digite o nome"
          />

          <Ajuda content="Utilize um e-mail válido">
            <CampoTexto
              label="E-mail"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Digite o e-mail"
            />
          </Ajuda>

          <CampoNumero
            label="Idade"
            name="idade"
            value={formData.idade}
            onChange={handleChange}
            min={0}
            max={120}
          />

          <CampoSelecao
            label="País"
            name="pais"
            value={formData.pais}
            onChange={handleChange}
            options={[
              {
                label: "Brasil",
                value: "Brasil",
              },
              {
                label: "Argentina",
                value: "Argentina",
              },
              {
                label: "Paraguai",
                value: "Paraguai",
              },
            ]}
          />

          <BotaoRadio
            label="Gênero"
            name="genero"
            value={formData.genero}
            onChange={handleChange}
            options={[
              {
                label: "Masculino",
                value: "masculino",
              },
              {
                label: "Feminino",
                value: "feminino",
              },
              {
                label: "Outro",
                value: "outro",
              },
            ]}
          />

          <CaixaSelecao
            label="Administrador do sistema"
            name="admin"
            checked={formData.admin}
            onChange={handleChange}
          />

          <Interruptor
            label="Usuário ativo"
            name="ativo"
            checked={formData.ativo}
            onChange={handleChange}
          />

          <Divisor />

          {/* Botões */}
          <Stack direction="row" justify="flex-end" gap="16px">
            <Botao variant="secondary" type="button">
              Cancelar
            </Botao>

            <Botao type="submit">Atualizar Usuário</Botao>
          </Stack>
        </Stack>
      </form>
    </Stack>
  );
}
