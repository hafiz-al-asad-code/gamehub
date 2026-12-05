import { createBrowserRouter } from "react-router";
import Root from "../layouts/Root";
import About from "../pages/About";
import Home from "../pages/Home";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        Component: Home,
        loader: () => fetch("/data.json"),
      },
      {
        path: "/about",
        Component: About,
      },
    ],
  },
]);
