import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const RegisterPage: React.FC = () => {
    const [form, setForm] = useState({ username: "", email: "", password: "" });
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        try {
            await axios.post("/api/auth/register", form);
            alert("Cont creat cu succes!");
            navigate("/login");
        } catch (err: unknown) {
            const msg =
                (err as { response?: { data?: string } }).response?.data ||
                "Eroare la înregistrare.";
            setError(msg);
        }
    };

    return (
        <div style={{ maxWidth: "400px", margin: "3rem auto", padding: "2rem", border: "1px solid #ccc", borderRadius: "8px" }}>
            <h2 style={{ textAlign: "center", marginBottom: "1rem" }}>Înregistrare</h2>
            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: "1rem" }}>
                    <label htmlFor="username">Nume utilizator:</label>
                    <input
                        id="username"
                        name="username"
                        value={form.username}
                        onChange={handleChange}
                        required
                        autoComplete="username"
                        style={{ width: "100%", padding: "8px" }}
                    />
                </div>
                <div style={{ marginBottom: "1rem" }}>
                    <label htmlFor="email">Email:</label>
                    <input
                        id="email"
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        autoComplete="email"
                        style={{ width: "100%", padding: "8px" }}
                    />
                </div>
                <div style={{ marginBottom: "1rem" }}>
                    <label htmlFor="password">Parolă:</label>
                    <input
                        id="password"
                        type="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        required
                        autoComplete="new-password"
                        style={{ width: "100%", padding: "8px" }}
                    />
                </div>
                {error && <div style={{ color: "red", marginBottom: "1rem" }}>{error}</div>}
                <button type="submit" style={{ width: "100%", padding: "10px" }}>
                    Creează cont
                </button>
            </form>
            <div style={{ textAlign: "center", marginTop: "1rem" }}>
                Ai deja cont? <Link to="/login">Autentifică-te</Link>
            </div>
        </div>
    );
};

export default RegisterPage;
