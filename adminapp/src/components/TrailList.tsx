import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

interface TrailDto {
    id: number;
    name: string;
    description: string;
    difficulty: string;
    length: string;
    elevation: string;
    timeEstimated: string;
    location: string;
}

const TrailList: React.FC = () => {
    const [trails, setTrails] = useState<TrailDto[]>([]);

    useEffect(() => {
        axios
            .get<TrailDto[]>("/api/trails")
            .then((res) => setTrails(res.data))
            .catch((err) => console.error("Eroare la încărcarea traseelor:", err));
    }, []);

    return (
        <div style={{ maxWidth: "1000px", margin: "2rem auto", fontFamily: "Segoe UI, sans-serif" }}>
            <h2 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>Lista Trasee</h2>

            <Link to="/admin/trails/create" style={{ display: "inline-block", marginBottom: "1rem", fontWeight: "bold" }}>
                ➕ Adaugă traseu
            </Link>

            {trails.map((trail) => (
                <div
                    key={trail.id}
                    style={{
                        border: "1px solid #ccc",
                        borderRadius: "8px",
                        padding: "1rem",
                        marginBottom: "1rem",
                        backgroundColor: "#f9f9f9",
                    }}
                >
                    <h3 style={{ margin: "0 0 0.5rem 0" }}>{trail.name}</h3>
                    <p><strong>Descriere:</strong> {trail.description}</p>
                    <p><strong>Dificultate:</strong> {trail.difficulty}</p>
                    <p><strong>Lungime:</strong> {trail.length} km</p>
                    <p><strong>Altitudine:</strong> {trail.elevation} m</p>
                    <p><strong>Durată estimată:</strong> {trail.timeEstimated}</p>
                    <p><strong>Locație:</strong> {trail.location}</p>

                    <div style={{ marginTop: "0.5rem" }}>
                        <Link
                            to={`/admin/map/${trail.id}`}
                            style={{
                                padding: "6px 12px",
                                borderRadius: "4px",
                                backgroundColor: "#007bff",
                                color: "#fff",
                                textDecoration: "none",
                                marginRight: "0.5rem",
                            }}
                        >
                            🗺️ Vezi pe hartă
                        </Link>

                        <Link
                            to={`/admin/trails/edit/${trail.id}`}
                            style={{
                                padding: "6px 12px",
                                borderRadius: "4px",
                                backgroundColor: "#28a745",
                                color: "#fff",
                                textDecoration: "none",
                            }}
                        >
                            ✏️ Editează
                        </Link>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default TrailList;
