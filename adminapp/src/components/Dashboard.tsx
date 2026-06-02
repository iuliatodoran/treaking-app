import React from "react";
import { Link } from "react-router-dom";

const buttonStyle: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    padding: "8px 12px",
    marginBottom: "10px",
    marginRight: "10px",
    backgroundColor: "#f0f0f0",
    color: "#333",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: 500,
    transition: "all 0.2s",
};

const Dashboard: React.FC = () => {
    return (
        <div>
            <h2 style={{ marginBottom: "1rem" }}>Panou administrare</h2>
            <Link to="/admin/trails" style={buttonStyle}>
                📍 Vezi toate traseele
            </Link>
            <Link to="/admin/trails/create" style={buttonStyle}>
                ➕ Adaugă traseu nou
            </Link>
            <Link to="/admin/users" style={buttonStyle}>
                👥 Vizualizează utilizatorii
            </Link>
            <Link to="/admin/map" style={buttonStyle}>
                🗺️ Vezi harta traseelor
            </Link>
        </div>
    );
};

export default Dashboard;