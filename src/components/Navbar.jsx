import { Link } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
    const { user, login, logout } = useContext(AuthContext);
    const [name, setName] = useState("");

    return (
        <div className="navbar">
            <h2><span>Movie</span>Hub</h2>

            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/favorites">Favorites</Link>
            </div>
            <div className="auth-section">
                {user ? (
                    <>
                        <span>Hi, {user.name}</span>
                        <button onClick={logout}>Logout</button>
                    </>
                ) : (
                    <>
                        <input
                            placeholder="Enter name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="login-input"
                        />
                        <button onClick={() => login(name)}>Login</button>
                    </>
                )}
            </div>
        </div>
    );
}