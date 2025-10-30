import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login.jsx";       // <-- folder name 'pages' (lowercase)
import CreateUser from "./pages/CreateUser.jsx";
import "./index.css";
import UsersList from "./Pages/UsersList.jsx";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/create-user" element={<CreateUser />} />
          <Route path="/users" element={<UsersList />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
