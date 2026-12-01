import { Routes, Route, BrowserRouter } from "react-router";

import Layout from "./Layout/Layout";

import Home from "./pages/Home/Home";

import ListaUsuarios from "./pages/Usuarios/ListaUsuarios";
import CriarUsuario from "./pages/Usuarios/CriarUsuario";
import EditarUsuario from "./pages/Usuarios/EditarUsuario";
import VisualizarUsuario from "./pages/Usuarios/VisualizarUsuario";
import PainelAdm from "./pages/administrador/PainelAdm";
import MeusCampeonatos from "./pages/Usuario/MeusCampeonatos";
import Login from "./pages/Login/login";
import CriarCampeonato from "./pages/administrador/CriarCampeonato";
import Times from "./pages/administrador/times";
import Partidas from "./pages/administrador/Partidas";
import Perfil from "./pages/Usuario/Perfil";
import Calendario from "./pages/Usuario/Calendario";
import Classificacao from "./pages/Usuario/Classificacao";
import Campeonatos from "./pages/Campeonatos/campeonatos";
import Cadastro from "./pages/Login/Cadastro";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<Home />} />
        <Route path="login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/admin/campeonatos/criar" element={<CriarCampeonato />} />
        {/* Telas principais */}
        <Route element={<Layout />}>
          <Route path="usuarios" element={<ListaUsuarios />} />
          <Route path="usuarios/:id" element={<VisualizarUsuario />} />
          <Route path="usuarios/:id/editar" element={<EditarUsuario />} />
          <Route path="admin" element={<PainelAdm />} />
          <Route path="/meus-campeonatos" element={<MeusCampeonatos />} />
          <Route path="/times" element={<Times />} />
          <Route path="/partidas" element={<Partidas />} />
          <Route path="/campeonatos" element={<Campeonatos />} />
          <Route path="/perfil" element={<Perfil />} />
          <Route path="/calendario" element={<Calendario />} />
          <Route path="/classificacao" element={<Classificacao />} />
          {/* <Route path="/cadastro" element={<Cadastro />} /> */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
