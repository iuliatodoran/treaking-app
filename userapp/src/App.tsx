import { Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import MapPage from "./pages/MapPage";
import { useAuth } from "./context/AuthContext"; // asigură-te că e corect
import type { ReactNode } from "react";
import StartPage from "./pages/StartPage";
import ProfilePage from "./pages/ProfilePage";
import TrailsPage from "./pages/TrailsPage";

function ProtectedRoute({ children }: { children: ReactNode }) {
    const { isAuthenticated } = useAuth();
    return isAuthenticated ? children : <Navigate to="/login" />;
}

function App() {
    return (
        <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route
                path="/map"
                element={<ProtectedRoute><MapPage /></ProtectedRoute>}
            />
            <Route
                path="/start"
                element={<ProtectedRoute><StartPage /></ProtectedRoute>}
            />
            <Route
                path="/profile"
                element={<ProtectedRoute><ProfilePage /></ProtectedRoute>}
            />
            <Route
                path="/trails"
                element={<ProtectedRoute><TrailsPage /></ProtectedRoute>}
            />
            <Route path="*" element={<Navigate to="/map" />} />
        </Routes>
    );
}

export default App;
