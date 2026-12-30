import { createBrowserRouter, type RouteObject } from "react-router";
import PanelLayout from "../../layouts/PanelLayout/PanelLayout";
import Auth from "../../pages/Auth";
import Customers from "../../pages/Customers";
import Dashboard from "../../pages/Dashboard";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <PanelLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "/customers",
        element: <Customers />,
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
    element: <Auth />,
  },
  {
    path: "/*",
    element: <>صفحه یافت نشد!</>,
  },
];

export default createBrowserRouter(routes);
