import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, GeoJSON } from "react-leaflet";
import { useParams } from "react-router-dom";
import axios from "axios";
import "leaflet/dist/leaflet.css";

interface TrailMapData {
    name: string;
    geomJson: string;
}

const MapPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [trail, setTrail] = useState<TrailMapData | null>(null);

    useEffect(() => {
        if (id) {
            axios
                .get(`/api/trails/${id}`)
                .then((res) => setTrail(res.data))
                .catch((err) => console.error("Eroare la încărcarea traseului:", err));
        }
    }, [id]);

    return (
        <div style={{ padding: "2rem" }}>
            <h2 style={{ marginBottom: "1rem" }}>🗺️ {trail?.name || "Traseu"}</h2>

            {trail?.geomJson ? (
                <MapContainer
                    style={{ height: "500px", width: "100%" }}
                    center={[45.9432, 24.9668]} // centrul României fallback
                    zoom={10}
                >
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    <GeoJSON data={JSON.parse(trail.geomJson)} />
                </MapContainer>
            ) : (
                <p>Se încarcă harta...</p>
            )}
        </div>
    );
};

export default MapPage;
