import { createBrowserRouter } from "react-router";
import Root from "../layouts/Root";
import Home from "../pages/Home";
import GameDetails from "../pages/GameDetails";
import Games from "../pages/Games";
import Login from "../pages/Login";
import Register from "../pages/Register";
import ForgetPassword from "../pages/ForgetPassword";
import MyProfile from "../pages/MyProfile";
import UpdateProfile from "../pages/UpdateProfile";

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
        path: "/games",
        Component: Games,
        loader: () => fetch("/data.json"),
      },
      {
        path: "/myProfile",
        Component: MyProfile,
      },
      {
        path: "/updateProfile",
        Component: UpdateProfile,
      },
      {
        path: "/gameDetails/:id",
        Component: GameDetails,
        loader: () => fetch("/data.json"),
      },
      {
        path: "/login",
        Component: Login,
      },
      {
        path: "/register",
        Component: Register,
      },
      {
        path: "/forgetPassword",
        Component: ForgetPassword,
      },
    ],
  },
]);
