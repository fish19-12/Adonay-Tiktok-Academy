import { Navigate, Route, Routes } from "react-router-dom";

import Home from "../pages/Home.jsx";
import TelegramAppEntry from "../pages/TelegramAppEntry.jsx";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/app" element={<TelegramAppEntry />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
