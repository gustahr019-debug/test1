import { Outlet } from "react-router";

import Stack from "../components/layout/Stack";
import Divisor from "../components/display/Divisor";

import "./Layout.css";
import Header from "../components/layout/Header";
import Rodape from "../components/layout/Rodape";

export default function Layout() {
  return (
    <Stack classNameAdicional="layout" style={{backgroundColor:"#000"}}>
      <Header />

      <Divisor />

      <main className="layout-main">
        <Outlet />
      </main>

      <Rodape />
    </Stack>
  );
}
