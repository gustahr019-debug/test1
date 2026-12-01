import { NavLink } from "react-router";
import Stack from "./Stack";

import "./Navbar.css";

function NavItem({ href, children }) {
  return (
    <NavLink className={"nav-item"} to={href}>
      {children}
    </NavLink>
  );
}

export default function Navbar({ links }) {
  return (
    <nav className="navbar">
      <Stack gap="10px" direction="row">
        {links.map((item) => {
          return (
            <NavItem key={item.href} href={item.href}>
              {item.label}
            </NavItem>
          );
        })}
      </Stack>
    </nav>
  );
}
