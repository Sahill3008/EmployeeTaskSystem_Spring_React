
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = ({ onLogin }) => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:8080/api/auth/login', { email, password });
            if (response.data) {
                // Login success
                localStorage.setItem('user', JSON.stringify(response.data));
                onLogin(response.data);
                navigate('/employees');
            }
        } catch (err) {
            setError("Invalid credentials");
        }
    };

    return (
        <div style={{ display: "flex", justifyContent: "center", marginTop: "50px" }}>
            <div style={{ border: "1px solid #ccc", padding: "20px", borderRadius: "5px", width: "300px" }}>
                <h2 style={{ textAlign: "center" }}>Login</h2>
                {error && <p style={{ color: "red" }}>{error}</p>}
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: "15px" }}>
                        <label>Email:</label>
                        <input
                            type="text"
                            style={{ width: "100%", padding: "5px" }}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div style={{ marginBottom: "15px" }}>
                        <label>Password:</label>
                        <input
                            type="password"
                            style={{ width: "100%", padding: "5px" }}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <button type="submit" style={{ width: "100%", padding: "10px", background: "#28a745", color: "white", border: "none" }}>Login</button>
                </form>
            </div>
        </div>
    );
};

export default Login;
