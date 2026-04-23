import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Login() {
    const [name, setName] = useState("");
    const { login } = useContext(AuthContext);

    return (
        <div style={{ padding: "20px" }}>
            <input
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <button onClick={() => login(name)}>Login</button>
        </div>
    );
}