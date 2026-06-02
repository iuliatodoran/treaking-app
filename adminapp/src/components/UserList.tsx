import React, { useEffect, useState } from "react";
import axios from "axios";

interface UserDto {
    id: number;
    username: string;
    email: string;
    createdAt: string;
}

const UserList: React.FC = () => {
    const [users, setUsers] = useState<UserDto[]>([]);

    useEffect(() => {
        axios.get<UserDto[]>("/api/users")
            .then((res) => setUsers(res.data))
            .catch((err) => console.error("Eroare la încărcare utilizatori:", err));
    }, []);

    return (
        <div>
            <h2>Lista utilizatori</h2>
            <ul>
                {users.map(user => (
                    <li key={user.id} style={{ marginBottom: "1rem" }}>
                        <strong>{user.username}</strong> – {user.email}<br />
                        Înregistrat la: {new Date(user.createdAt).toLocaleString()}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default UserList;