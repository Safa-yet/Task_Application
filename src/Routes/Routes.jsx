import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import LandingPage from "../Pages/HomePage/LandingPage";
import AdminPortal from "../Pages/Portal/AdminPortal";
import SignUp from "../Component/auth/Singup/SignUp";
import SignIn from "../Component/auth/Signin/SignIn";

export const router = createBrowserRouter([
  {
    path: "/",
    Component :MainLayout,
    children: [
      {
        index: true,
        Component : LandingPage
      },
      {
        path : '/admin/portal',
        Component : AdminPortal
      },
      {
        path: '/auth/signup',
        Component : SignUp
      },
      {
        path: "/auth/signin,",
        Component : SignIn
      }
    ]
  },
]);
