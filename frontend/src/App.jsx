import React, { useContext } from "react";
import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import RegisterOrg from "./pages/RegisterOrg";
import Login from "./pages/Login";
import Employees from "./pages/Employees";
import Teams from "./pages/Teams";
import { AuthContext, AuthProvider } from "./context/AuthContext";

function PrivateRoute({ children }) {
  const { user } = useContext(AuthContext);
  return user ? children : <Navigate to="/login" />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <nav style={{ display: "flex", gap: 10 }}>
          <Link to="/register">Register Org</Link>
          <Link to="/login">Login</Link>
          <Link to="/employees">Employees</Link>
          <Link to="/teams">Teams</Link>
        </nav>

        <Routes>
          <Route path="/register" element={<RegisterOrg />} />
          <Route path="/login" element={<Login />} />
          <Route path="/employees" element={<PrivateRoute><Employees/></PrivateRoute>} />
          <Route path="/teams" element={<PrivateRoute><Teams/></PrivateRoute>} />
          <Route path="*" element={<Navigate to="/employees" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}