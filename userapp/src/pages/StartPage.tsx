import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function StartPage() {
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    return (
        <div style={{ maxWidth: 400, margin: "auto", marginTop: 100, textAlign: "center" }}>
            <h2>Bun venit, {user?.username}!</h2>
            <p>Selectează o opțiune:</p>

            <div style={{ display: "flex", flexDirection: "column", gap: 15, marginTop: 20 }}>
                <button onClick={() => navigate("/map")}>🗺️ Harta GPS</button>
                <button onClick={() => navigate("/trails")}>🥾 Trasee</button>
                <button onClick={() => navigate("/profile")}>👤 Profilul meu</button>
                <button onClick={() => { logout(); navigate("/login"); }} style={{ marginTop: 30, background: "crimson", color: "white" }}>
                    Logout
                </button>
            </div>
        </div>
    );
}
