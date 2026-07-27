import { Routes, Route} from "react-router-dom";

import Home from "../Pages/Home";
import Dashboard from "../Pages/Dashboard";
import SignInPages from "../Pages/SignInPages";
import SignUpPages from "../Pages/SignUpPages";
import ProtectedRoutes from "./ProtectedRoutes";

function AppRoutes() {
  return (
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<ProtectedRoutes> <Dashboard /> </ProtectedRoutes>} />
        <Route path="/sign-in/*" element={<SignInPages />} />
        <Route path="/sign-up/*" element={<SignUpPages />} />
    </Routes>
  )
}

export default AppRoutes;