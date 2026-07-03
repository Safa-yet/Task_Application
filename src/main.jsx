import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { router } from "./Routes/Routes";
import { RouterProvider } from "react-router";
import AuthProvider from "./Component/auth/providers/AuthProvider";
;
// import App from './App.jsx'

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>


    <RouterProvider router={router}></RouterProvider>
    </AuthProvider>
  </StrictMode>,
);
