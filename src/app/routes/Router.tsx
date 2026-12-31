import { createBrowserRouter, type RouteObject } from "react-router";
import PanelLayout from "../../layouts/PanelLayout/PanelLayout";
import Auth from "../../pages/Auth";
import CustomerForm from "../../pages/CustomerForm";
import Customers from "../../pages/Customers";
import Dashboard from "../../pages/Dashboard";
import RouteProtection from "./RouteProtection";

const routes: RouteObject[] = [
  {
    path: "/",
    element: (
      <RouteProtection>
        <PanelLayout />
      </RouteProtection>
    ),
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "/customers",
        children: [
          { index: true, element: <Customers /> },
          { path: "new", element: <CustomerForm /> },
        ],
      },
      {
        path: "/products",
        element: <>محصولات</>,
      },
      {
        path: "/sales",
        element: <>فروش‌ها</>,
      },
      {
        path: "/purchases",
        element: <>خریدها</>,
      },
      {
        path: "/reports",
        element: <>گزارشات</>,
      },
      {
        path: "/settings",
        element: <>تنظیمات</>,
      },
    ],
  },
  {
    path: "/auth",
    element: (
      <RouteProtection auth>
        <Auth />
      </RouteProtection>
    ),
  },
  {
    path: "/*",
    element: <>صفحه یافت نشد!</>,
  },
];

export default createBrowserRouter(routes);
