import { createBrowserRouter, type RouteObject } from "react-router";
import PanelLayout from "../../layouts/PanelLayout/PanelLayout";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <PanelLayout />,
    children: [
      {
        index: true,
        element: <>element</>,
      },
    ],
  },
  {
    path: "/*",
    element: <>صفحه یافت نشد!</>,
  },
];

export default createBrowserRouter(routes);
