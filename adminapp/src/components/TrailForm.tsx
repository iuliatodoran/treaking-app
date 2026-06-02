import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
interface TrailDto {
    id?: number;
    name: string;
    description: string;
    difficulty: "easy" | "moderate" | "hard";
    length: string;
    elevation: string;
    timeEstimated: string;
    location: string;
    geomJson: string;
}

const TrailForm: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [form, setForm] = useState<TrailDto>({
        name: "",
        description: "",
        difficulty: "easy",
        length: "",
        elevation: "",
        timeEstimated: "",
        location: "",
        geomJson: "",
    });

    useEffect(() => {
        if (id) {
            axios.get<TrailDto>(`/api/trails/${id}`)
                .then(res => {
                    const data = res.data;
                    setForm({
                        ...data,
                        length: data.length !== null ? data.length.toString() : "",
                        elevation: data.elevation !== null ? data.elevation.toString() : "",
                        timeEstimated: data.timeEstimated !== null
                            ? data.timeEstimated.toString()
                            : "",
                        geomJson: data.geomJson ?? "",
                    });
                })
                .catch(err => console.error("Eroare la încărcarea traseului:", err));
        }
    }, [id]);



    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        setForm((prevForm) => ({
            ...prevForm,
            [name]: value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (id) {
                await axios.put(`/api/trails/${id}`, form);
            } else {
                await axios.post("/api/trails", form);
            }
            navigate("/admin/trails");
        } catch (error) {
            console.error("Eroare la salvare traseu:", error);
        }
    };

    return (
        <div style={{ maxWidth: "700px", margin: "2rem auto", padding: "2rem", fontFamily: "Segoe UI, sans-serif" }}>
            <h2 style={{ fontSize: "1.6rem", marginBottom: "1.5rem" }}>
                {id ? "Editează traseu" : "Adaugă traseu"}
            </h2>

            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: "1.2rem" }}>
                    <label style={{ display: "block", fontWeight: 600, marginBottom: "0.3rem" }}>Nume:</label>
                    <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        style={inputStyle}
                    />
                </div>

                <div style={{ marginBottom: "1.2rem" }}>
                    <label style={{ display: "block", fontWeight: 600, marginBottom: "0.3rem" }}>Descriere:</label>
                    <textarea
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        rows={3}
                        required
                        style={inputStyle}
                    />
                </div>

                <div style={{ marginBottom: "1.2rem" }}>
                    <label style={{ display: "block", fontWeight: 600, marginBottom: "0.3rem" }}>Dificultate:</label>
                    <select
                        name="difficulty"
                        value={form.difficulty}
                        onChange={handleChange}
                        required
                        style={inputStyle}
                    >
                        {difficultyOptions.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                                {opt.label}
                            </option>
                        ))}
                    </select>

                </div>

                <div style={{ marginBottom: "1.2rem" }}>
                    <label style={{ display: "block", fontWeight: 600, marginBottom: "0.3rem" }}>Lungime (km):</label>
                    <input
                        type="number"
                        name="length"
                        value={form.length}
                        onChange={handleChange}
                        required
                        style={inputStyle}
                    />
                </div>

                <div style={{ marginBottom: "1.2rem" }}>
                    <label style={{ display: "block", fontWeight: 600, marginBottom: "0.3rem" }}>Altitudine (m):</label>
                    <input
                        type="number"
                        name="elevation"
                        value={form.elevation}
                        onChange={handleChange}
                        required
                        style={inputStyle}
                    />
                </div>

                <div style={{ marginBottom: "1.2rem" }}>
                    <label style={{ display: "block", fontWeight: 600, marginBottom: "0.3rem" }}>Durată estimată (hh:mm:ss):</label>
                    <input
                        type="text"
                        name="timeEstimated"
                        value={form.timeEstimated}
                        onChange={handleChange}
                        required
                        style={inputStyle}
                    />
                </div>

                <div style={{ marginBottom: "1.2rem" }}>
                    <label style={{ display: "block", fontWeight: 600, marginBottom: "0.3rem" }}>Locație:</label>
                    <input
                        type="text"
                        name="location"
                        value={form.location}
                        onChange={handleChange}
                        required
                        style={inputStyle}
                    />
                </div>

                <div style={{ marginBottom: "1.8rem" }}>
                    <label style={{ display: "block", fontWeight: 600, marginBottom: "0.3rem" }}>GeoJSON (linie):</label>
                    <textarea
                        name="geomJson"
                        value={form.geomJson}
                        onChange={handleChange}
                        rows={3}
                        required
                        style={inputStyle}
                    />
                </div>

                <button
                    type="submit"
                    style={{
                        backgroundColor: "#007bff",
                        color: "#fff",
                        padding: "10px 20px",
                        border: "none",
                        borderRadius: "6px",
                        cursor: "pointer",
                        fontWeight: "bold",
                        transition: "background-color 0.2s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#0056b3")}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#007bff")}
                >
                    {id ? "💾 Salvează modificările" : "➕ Adaugă traseul"}
                </button>
            </form>
        </div>
    );
};

const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "8px",
    borderRadius: "6px",
    border: "1px solid #ccc",
};

const difficultyOptions = [
    { value: "easy", label: "Ușor" },
    { value: "moderate", label: "Mediu" },
    { value: "hard", label: "Dificil" },
];

export default TrailForm;
