import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";

const App = () => {
  return (
    <Routes>
      <Route path="/admin/login" element={<Login />} />
      <Route path="/admin/dashboard" element={<h1>Admin Dashboard</h1>} />
    </Routes>
  );
};

export default App;
