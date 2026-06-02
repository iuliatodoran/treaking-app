import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

interface Trail {
    id: number;
    name: string;
    description: string;
    difficulty: string;
}

export default function TrailsPage() {
    const [trails, setTrails] = useState<Trail[]>([]);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        axios.get("/api/trails")
            .then(res => setTrails(res.data))
            .catch(() => setError("Eroare la încărcarea traseelor."));
    }, []);

    return (
        <div>
            <header style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: 40,
                padding: "15px 0",
                backgroundColor: "#2c3e50",
                color: "white",
                fontWeight: "bold",
                fontSize: "1.1rem",
                boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
                marginBottom: 40
            }}>
                <Link to="/start" style={{ color: "white", textDecoration: "none" }}>🏠 Start</Link>
                <Link to="/trails" style={{ color: "white", textDecoration: "none" }}>🗺️ Trasee</Link>
                <Link to="/map" style={{ color: "white", textDecoration: "none" }}>📍 Hartă</Link>
                <Link to="/profile" style={{ color: "white", textDecoration: "none" }}>👤 Profil</Link>
            </header>

        <div style={{ maxWidth: 800, margin: "auto", marginTop: 50, padding: 20 }}>
            <h2 style={{ textAlign: "center", marginBottom: 30 }}>Trasee disponibile</h2>
            {error && <p style={{ color: "red" }}>{error}</p>}
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                {trails.map(trail => (
                    <div key={trail.id} style={{ border: "1px solid #ccc", borderRadius: 10, padding: 15, background: "#f9f9f9" }}>
                        <h3>{trail.name}</h3>
                        <p>{trail.description}</p>
                        <p><strong>Dificultate:</strong> {trail.difficulty}</p>
                        <button onClick={() => navigate("/map")}>Începe traseul</button>
                    </div>
                ))}
            </div>
            </div>
        </div>
    );
}
