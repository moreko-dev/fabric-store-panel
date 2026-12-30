import { NavLink } from "react-router";
import type { SidebarItemLinkType } from "../types";

function SidebarLink({ label, to, end = false }: SidebarItemLinkType) {
  return (
    <NavLink
      to={to}
      end={end}
      className="p-2 transition-colors duration-200 hover:bg-bg-muted hover:text-text-accent"
    >
      {label}
    </NavLink>
  );
}

export default SidebarLink;
