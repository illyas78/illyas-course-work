import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";

import CreatorDashboard from "../pages/CreatorDashboard";
import ConsumerDashboard from "../pages/ConsumerDashboard";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/creator"
          element={<CreatorDashboard />}
        />

        <Route
          path="/consumer"
          element={<ConsumerDashboard />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;