import { PANELS_CN } from "../../../../constants/UiConstants";
import SidebarItemGroup from "./components/SidebarItemGroup";
import type { SidebarItemGroupType } from "./types";

const sidebarItems: SidebarItemGroupType[] = [
  {
    title: "داشبورد",
    links: [{ label: "نمای کلی", to: "/", end: true }],
  },
  {
    title: "دکان",
    links: [
      { label: "مشاهده‌ی مشتریان", to: "/customers", end: true },
      { label: "مشاهده‌ی محصولات", to: "/products", end: true },
      { label: "سفارشات فروش", to: "/sales", end: true },
      { label: "سفارشات خرید", to: "/purchases", end: true },
    ],
  },
  {
    title: "گزارشات",
    links: [{ label: "آمار و گزارشات", to: "/reports", end: true }],
  },
  {
    title: "سایر",
    links: [{ label: "تنظیمات", to: "/settings", end: true }],
  },
];

function PanelSidebar() {
  return (
    <nav className={`${PANELS_CN} flex flex-col gap-2 select-none`}>
      {sidebarItems.map((group, index) => (
        <SidebarItemGroup key={index} {...group} />
      ))}
    </nav>
  );
}

export default PanelSidebar;
