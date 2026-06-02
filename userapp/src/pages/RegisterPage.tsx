import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function RegisterPage() {
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        try {
            await axios.post("/api/auth/register", {
                username,
                email,
                password,
            });
            navigate("/login");
        } catch (err: unknown) {
            if (axios.isAxiosError(err)) {
                setError(err.response?.data || "Eroare la înregistrare.");
            } else {
                setError("Eroare necunoscută la înregistrare.");
            }
        }
    };

    return (
        <div style={{ maxWidth: 400, margin: "auto", marginTop: 100, padding: 20, border: "1px solid #ccc", borderRadius: 10, background: "#fff", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
            <h2 style={{ textAlign: "center", marginBottom: 20 }}>Înregistrare</h2>
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 15 }}>
                <input
                    type="text"
                    placeholder="Nume utilizator"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    style={{ padding: 10, borderRadius: 5, border: "1px solid #ccc" }}
                />
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    style={{ padding: 10, borderRadius: 5, border: "1px solid #ccc" }}
                />
                <input
                    type="password"
                    placeholder="Parolă"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    style={{ padding: 10, borderRadius: 5, border: "1px solid #ccc" }}
                />
                <button type="submit" style={{ padding: 10, borderRadius: 5, backgroundColor: "#4CAF50", color: "white", fontWeight: "bold", cursor: "pointer" }}>Înregistrare</button>
            </form>
            {error && <p style={{ color: "red", marginTop: 10 }}>{error}</p>}
        </div>
    );
}