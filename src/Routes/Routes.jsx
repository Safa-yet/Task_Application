import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import LandingPage from "../Pages/HomePage/LandingPage";
import SignUp from "../Component/auth/Singup/Signup";
import SignIn from "../Component/auth/Singin/SignIn";
import Dashboard from "../Pages/Dashoard/Dashboard";
import Posting from "../Pages/Post/Posting";
import ProtectedRoute from "./ProtectedRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: LandingPage,
      },
      {
        path: "/dashboard",
        element: (
          <ProtectedRoute allowedRoles={["Admin"]}>
            <Dashboard />
          </ProtectedRoute>
        ),
      },
      {
        path: "/auth/signup",
        Component: SignUp,
      },
      {
        path: "/auth/signin",
        Component: SignIn,
      },
      {
        path: "/posting",
        element: (
          <ProtectedRoute allowedRoles={["Manager", "Admin"]}>
            <Posting />
          </ProtectedRoute>
        ),
      },
    ],
  },
]);
