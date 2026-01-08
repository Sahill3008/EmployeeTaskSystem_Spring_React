
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AddEmployee = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        department: '',
        password: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:8080/api/employees', formData);
            navigate('/employees');
        } catch (error) {
            console.error("Error creating employee:", error);
            alert("Failed to create employee");
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>Add New Employee</h2>
            <form onSubmit={handleSubmit} style={{ maxWidth: "400px" }}>
                <div style={{ marginBottom: "10px" }}>
                    <label>Name:</label>
                    <input style={{ display: "block", width: "100%" }} type="text" name="name" value={formData.name} onChange={handleChange} required />
                </div>
                <div style={{ marginBottom: "10px" }}>
                    <label>Email:</label>
                    <input style={{ display: "block", width: "100%" }} type="email" name="email" value={formData.email} onChange={handleChange} required />
                </div>
                <div style={{ marginBottom: "10px" }}>
                    <label>Department:</label>
                    <input style={{ display: "block", width: "100%" }} type="text" name="department" value={formData.department} onChange={handleChange} required />
                </div>
                <div style={{ marginBottom: "10px" }}>
                    <label>Password (for Login):</label>
                    <input style={{ display: "block", width: "100%" }} type="password" name="password" value={formData.password} onChange={handleChange} required />
                </div>
                <button type="submit">Create Employee</button>
            </form>
        </div>
    );
};

export default AddEmployee;
