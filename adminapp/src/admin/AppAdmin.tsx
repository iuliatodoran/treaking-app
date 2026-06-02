import React from "react";
import { Routes, Route, NavLink } from "react-router-dom";
import TrailList from "@components/TrailList";
import TrailForm from "@components/TrailForm";
import UserList from "@components/UserList";
import MapPage from "@components/MapPage";
import Dashboard from "@components/Dashboard";


const AppAdmin: React.FC = () => {
    return (
        <div style={{ maxWidth: "1000px", margin: "2rem auto", padding: "2rem", fontFamily: "Segoe UI, sans-serif" }}>
            <h1 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "1rem" }}>Admin Dashboard</h1>

            <nav style={{ marginBottom: "2rem", borderBottom: "1px solid #ccc", paddingBottom: "1rem" }}>
                <NavLink
                    to="/admin"
                    end
                    style={({ isActive }) => ({
                        marginRight: "1rem",
                        textDecoration: "none",
                        fontWeight: "bold",
                        color: isActive ? "#007bff" : "#333",
                    })}
                >
                    Dashboard
                </NavLink>
                <NavLink
                    to="/admin/trails"
                    style={({ isActive }) => ({
                        marginRight: "1rem",
                        textDecoration: "none",
                        fontWeight: "bold",
                        color: isActive ? "#007bff" : "#333",
                    })}
                >
                    Trasee
                </NavLink>
                <NavLink
                    to="/admin/users"
                    style={({ isActive }) => ({
                        marginRight: "1rem",
                        textDecoration: "none",
                        fontWeight: "bold",
                        color: isActive ? "#007bff" : "#333",
                    })}
                >
                    Utilizatori
                </NavLink>
                <NavLink
                    to="/admin/map"
                    style={({ isActive }) => ({
                        textDecoration: "none",
                        fontWeight: "bold",
                        color: isActive ? "#007bff" : "#333",
                    })}
                >
                    Hartă
                </NavLink>
            </nav>


            <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="trails" element={<TrailList />} />
                <Route path="trails/create" element={<TrailForm />} />
                <Route path="trails/edit/:id" element={<TrailForm />} />
                <Route path="users" element={<UserList />} />
                <Route path="map" element={<MapPage />} />
            </Routes>
        </div>
    );
};

export default AppAdmin;
