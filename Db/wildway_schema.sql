CREATE EXTENSION IF NOT EXISTS postgis;
SET search_path TO wildway, public;

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE trails (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    difficulty VARCHAR(10) NOT NULL CHECK (difficulty IN ('easy', 'moderate', 'hard')),
    length DECIMAL(5,2),
    elevation INT,
    time_estimated INTERVAL,
    location VARCHAR(255),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    geom GEOMETRY(LineString, 4326)
);

CREATE TABLE points (
    id SERIAL PRIMARY KEY,
    trail_id INT REFERENCES trails(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(50),
    geom GEOMETRY(Point, 4326)
);

CREATE TABLE logs (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id) ON DELETE CASCADE,
    trail_id INT REFERENCES trails(id) ON DELETE SET NULL,
    started_at TIMESTAMP NOT NULL,
    completed_at TIMESTAMP,
    distance_km DECIMAL(5,2),
    duration INTERVAL,
    geom GEOMETRY(LineString, 4326)
);

CREATE TABLE reviews (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id) ON DELETE CASCADE,
    trail_id INT REFERENCES trails(id) ON DELETE CASCADE,
    rating INT CHECK (rating BETWEEN 1 AND 5),
    comment TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Trasee: pentru interogari pe linii (LineString)
CREATE INDEX idx_trails_geom ON trails USING GIST (geom);

-- Puncte de interes: pentru locatii (Point)
CREATE INDEX idx_points_geom ON points USING GIST (geom);

-- Jurnale de activitate: trasee parcurs
CREATE INDEX idx_logs_geom ON logs USING GIST (geom);

-- Utilizatori
CREATE INDEX idx_users_username ON users (username);
CREATE INDEX idx_users_email ON users (email);

-- Jurnale (logs)
CREATE INDEX idx_logs_user_id ON logs (user_id);
CREATE INDEX idx_logs_trail_id ON logs (trail_id);

-- Recenzii
CREATE INDEX idx_reviews_user_id ON reviews (user_id);
CREATE INDEX idx_reviews_trail_id ON reviews (trail_id);

-- Puncte
CREATE INDEX idx_points_trail_id ON points (trail_id);

-- Ex: recenzii dupa utilizator + traseu
CREATE INDEX idx_reviews_user_trail ON reviews (user_id, trail_id);