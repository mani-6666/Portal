import { BrowserRouter, Routes, Route } from "react-router-dom";

import Signup from "./pages/Singup";
import Login from "./pages/Login";
import HRAdmin from "./pages/HRAdmin";
import Manager from "./pages/Manager";
import TeamLead from "./pages/TeamLead";
import Employee from "./pages/Employee";
import Unauthorized from "./pages/Unauthorized";

import ProtectedRoute from "./auth/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";


export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Signup />} />

        
          <Route path="/login" element={<Login/>} />

          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={["HR_ADMIN"]}>
                <HRAdmin />
              </ProtectedRoute>
            }
          />

          <Route
            path="/manager"
            element={
              <ProtectedRoute allowedRoles={["MANAGER"]}>
                <Manager />
              </ProtectedRoute>
            }
          />

          <Route
            path="/teamlead"
            element={
              <ProtectedRoute allowedRoles={["TEAM_LEAD"]}>
                <TeamLead />
              </ProtectedRoute>
            }
          />

          <Route
            path="/employee"
            element={
              <ProtectedRoute allowedRoles={["EMPLOYEE"]}>
                <Employee />
              </ProtectedRoute>
            }
          />

          <Route path="/unauthorized" element={<Unauthorized />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
