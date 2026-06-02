import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { Link } from "react-router-dom";

L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

function calculateDistance(route: [number, number][]): number {
    const toRad = (x: number) => (x * Math.PI) / 180;
    let total = 0;
    for (let i = 1; i < route.length; i++) {
        const [lat1, lon1] = route[i - 1];
        const [lat2, lon2] = route[i];
        const R = 6371;
        const dLat = toRad(lat2 - lat1);
        const dLon = toRad(lon2 - lon1);
        const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        total += R * c;
    }
    return total;
}

export default function MapPage() {
    const [position, setPosition] = useState<[number, number] | null>(null);
    const [route, setRoute] = useState<[number, number][]>([]);
    const [tracking, setTracking] = useState(false);
    const [elapsedTime, setElapsedTime] = useState(0);
    const watchIdRef = useRef<number | null>(null);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    const startTracking = () => {
        if (!tracking && 'geolocation' in navigator) {
            setTracking(true);
            setElapsedTime(0);
            setRoute([]);
            watchIdRef.current = navigator.geolocation.watchPosition(
                (pos) => {
                    const coords: [number, number] = [pos.coords.latitude, pos.coords.longitude];
                    setPosition(coords);
                    setRoute(prev => [...prev, coords]);
                },
                (err) => {
                    console.error("Eroare GPS:", err);
                },
                {
                    enableHighAccuracy: true,
                    maximumAge: 5000,
                    timeout: 10000,
                }
            );
            intervalRef.current = setInterval(() => {
                setElapsedTime(prev => prev + 1);
            }, 1000);
        }
    };

    const stopTracking = () => {
        if (watchIdRef.current !== null) {
            navigator.geolocation.clearWatch(watchIdRef.current);
            watchIdRef.current = null;
        }
        if (intervalRef.current !== null) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
        setTracking(false);
    };

    useEffect(() => {
        return () => stopTracking();
    }, []);

    useEffect(() => {
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                const { latitude, longitude } = pos.coords;
                setPosition([latitude, longitude]);
            },
            (err) => {
                console.error("Eroare la obtinerea locatiei:", err);
            }
        );
    }, []);

    const distantaParcursa = calculateDistance(route).toFixed(2);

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
                marginBottom: 20
            }}>
                <Link to="/start" style={{ color: "white", textDecoration: "none" }}>🏠 Start</Link>
                <Link to="/trails" style={{ color: "white", textDecoration: "none" }}>🗺️ Trasee</Link>
                <Link to="/map" style={{ color: "white", textDecoration: "none" }}>📍 Hartă</Link>
                <Link to="/profile" style={{ color: "white", textDecoration: "none" }}>👤 Profil</Link>
            </header>

            <div style={{ height: '80vh', width: '90%', maxWidth: '900px', margin: '0 auto', position: 'relative', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.2)' }}>
                {position && (
                    <MapContainer
                        center={position}
                        zoom={15}
                        scrollWheelZoom={true}
                        style={{ height: '100%', width: '100%' }}
                    >
                        <TileLayer
                            attribution='&copy; OpenStreetMap contributors'
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />
                        <Marker position={position}>
                            <Popup>Esti aici!</Popup>
                        </Marker>
                        {route.length > 1 && (
                            <Polyline positions={route} pathOptions={{ color: 'blue' }} />
                        )}
                    </MapContainer>
                )}

                <div style={{
                    position: 'absolute',
                    bottom: 20,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    backgroundColor: 'white',
                    padding: '15px 20px',
                    borderRadius: 12,
                    boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
                    textAlign: 'center',
                    zIndex: 1000
                }}>
                    {!tracking ? (
                        <button onClick={startTracking}>▶️ Începe traseul</button>
                    ) : (
                        <>
                            <div><strong>⏱️ Timp:</strong> {Math.floor(elapsedTime / 60)}m {elapsedTime % 60}s</div>
                            <div><strong>📏 Distanță:</strong> {distantaParcursa} km</div>
                            <button onClick={stopTracking} style={{ marginTop: 10 }}>⏹️ Oprește traseul</button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
