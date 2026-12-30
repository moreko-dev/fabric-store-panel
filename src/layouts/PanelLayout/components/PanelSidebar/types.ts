export interface SidebarItemLinkType {
  label: string;
  to: string;
  end?: boolean;
}

export interface SidebarItemGroupType {
  title: string;
  links: SidebarItemLinkType[];
}
