import type { SidebarItemGroupType } from "../types";
import SidebarLink from "./SidebarLink";

function SidebarItemGroup({ title, links }: SidebarItemGroupType) {
  return (
    <div>
      <span className="w-full flex items-center gap-2 text-text-secondary mb-2 after:content-[''] after:flex-1 after:h-px after:bg-border-default">
        {title}
      </span>
      <div className="flex flex-col gap-1 border-s border-border-focus">
        {links.map((link, index) => (
          <SidebarLink key={index} {...link} />
        ))}
      </div>
    </div>
  );
}

export default SidebarItemGroup;
