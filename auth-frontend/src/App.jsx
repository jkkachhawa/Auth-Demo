import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Singup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute  from "./routes/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";

export default function App(){
  return(
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login/>} />
          <Route path="/signup" element={<Singup/>} />
          <Route path="/dashboard" element={
            <Dashboard/>
            } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}