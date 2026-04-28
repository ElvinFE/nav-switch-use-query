import { createBrowserRouter } from "react-router";
import Users from "../components/users";
import Products from "../components/products";
import Nav from "../components/nav";
import Layout from "../layout";

export const routers = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "products",
        element: <Products />,
      },
      {
        path: "users",
        element: <Users />,
      },
    ],
  },
]);
