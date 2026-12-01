import Logo from "../display/Logo";
import Navbar from "./Navbar";
import "./Header.css";
import trofeu from "../../assets/trofeu.svg";

// // Links padrão (não recriados a cada render)
// const DEFAULT_LINKS = [
//   { href: "/usuarios", label: "Usuários" },
//   { href: "/usuarios/criar", label: "Criar usuários" },
// ];

export default function Header({
  temLogo = true,
  links,
  logoSrc = trofeu,
  logoAlt = "Meu Site",
  children, // flexibilidade extra
}) {
  return (
    <header className={"header"}>
      {temLogo && <Logo src={logoSrc} alt={logoAlt} />}
      <h1 className="nome-site">Liga dos Campeonatos</h1>
      <div className="desktop-nav">{links && <Navbar links={links} />}</div>

      {/* Qualquer conteúdo adicional injetado de fora */}
      {children}
    </header>
  );
}
