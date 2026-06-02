import { useAuth } from "../hooks/useAuth";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

interface UserLog {
    trailName: string;
    distanceKm: number;
    durationHours: number;
    startedAt: string;
}

export default function ProfilePage() {
    const { user } = useAuth();
    const [logs, setLogs] = useState<UserLog[]>([]);

    useEffect(() => {
        if (user) {
            fetch(`http://localhost:5041/api/logs/user/${user.id}`)
                .then(res => res.json())
                .then(data => setLogs(data))
                .catch(err => console.error("Eroare la preluarea logurilor:", err));
        }
    }, [user]);

    const getCelMaiLung = () => {
        return logs.reduce((max, l) => (l.distanceKm > max.distanceKm ? l : max), logs[0]);
    };

    const getCelMaiRapid = () => {
        return logs.reduce((best, l) => {
            const vitezaBest = best.distanceKm / best.durationHours;
            const vitezaCurenta = l.distanceKm / l.durationHours;
            return vitezaCurenta > vitezaBest ? l : best;
        }, logs[0]);
    };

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
        <div
            style={{
                maxWidth: 600,
                margin: "auto",
                marginTop: 100,
                textAlign: "center",
                padding: 20,
                border: "1px solid #ccc",
                borderRadius: 10,
                background: "#fff",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
        >
            <h2 style={{ marginBottom: 20 }}>Profil utilizator</h2>
            {user ? (
                <div style={{ textAlign: "left" }}>
                    <p><strong>Nume utilizator:</strong> {user.username}</p>
                    <p><strong>Email:</strong> {user.email}</p>

                    <h3 style={{ marginTop: 30 }}>Trasee parcurse:</h3>
                    {logs.length > 0 ? (
                        <ul>
                            {logs.map((log, idx) => (
                                <li key={idx}>
                                    {log.trailName} – {log.distanceKm} km – {log.durationHours.toFixed(2)} h – {new Date(log.startedAt).toLocaleDateString()}
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p>Nu ai parcurs niciun traseu încă.</p>
                    )}

                    {logs.length > 0 && (
                        <>
                            <h3 style={{ marginTop: 30 }}>Recorduri:</h3>
                            <p>🏅 Cel mai lung traseu: {getCelMaiLung().trailName} ({getCelMaiLung().distanceKm} km)</p>
                            <p>⏱️ Cel mai rapid traseu: {getCelMaiRapid().trailName} ({(getCelMaiRapid().distanceKm / getCelMaiRapid().durationHours).toFixed(2)} km/h)</p>
                        </>
                    )}
                </div>
            ) : (
                <p>Datele utilizatorului nu sunt disponibile.</p>
            )}
            </div>
        </div>
    );
}
