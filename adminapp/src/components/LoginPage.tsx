import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const LoginPage: React.FC = () => {
    const [form, setForm] = useState({ email: "", password: "" });
    const navigate = useNavigate();
    const [error, setError] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        try {
            const res = await axios.post("/api/auth/login", form);
            localStorage.setItem("user", JSON.stringify(res.data));
            navigate("/admin");
        } catch (err: unknown) {
            const msg =
                (err as { response?: { data?: string } }).response?.data ||
                "Email sau parolă incorectă.";
            setError(msg);
        }
    };

    return (
        <div style={{ maxWidth: "400px", margin: "3rem auto", padding: "2rem", border: "1px solid #ccc", borderRadius: "8px" }}>
            <h2 style={{ textAlign: "center", marginBottom: "1rem" }}>Autentificare</h2>
            <form onSubmit={handleSubmit}>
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
                        autoComplete="current-password"
                        style={{ width: "100%", padding: "8px" }}
                    />
                </div>
                {error && <div style={{ color: "red", marginBottom: "1rem" }}>{error}</div>}
                <button type="submit" style={{ width: "100%", padding: "10px" }}>
                    Autentifică-te
                </button>
            </form>
            <div style={{ textAlign: "center", marginTop: "1rem" }}>
                Nu ai cont? <Link to="/register">Înregistrează-te</Link>
            </div>
        </div>
    );
};

export default LoginPage;
