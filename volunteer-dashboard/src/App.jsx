// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import VolunteerDashboard from "./pages/Volunteer/Dashboard";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<VolunteerDashboard />} />
        {/* Future routes will go here */}
      </Routes>
    </BrowserRouter>
  );
}
