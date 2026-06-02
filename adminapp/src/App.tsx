import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "@components/LoginPage";
import RegisterPage from "@components/RegisterPage";
import AppAdmin from "./admin/AppAdmin";

const App: React.FC = () => {
    const isLoggedIn = localStorage.getItem("user") !== null;

    return (
        <Router>
            <Routes>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route
                    path="/admin/*"
                    element={isLoggedIn ? <AppAdmin /> : <Navigate to="/login" />}
                />
                <Route path="*" element={<Navigate to={isLoggedIn ? "/admin" : "/login"} />} />
            </Routes>
        </Router>
    );
};

export default App;
