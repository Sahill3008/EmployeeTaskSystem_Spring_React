
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const EmployeeList = () => {
    const [employees, setEmployees] = useState([]);

    useEffect(() => {
        loadEmployees();
    }, []);

    const loadEmployees = async () => {
        try {
            const result = await axios.get('http://localhost:8080/api/employees');
            setEmployees(result.data);
        } catch (error) {
            console.error("Error loading employees:", error);
        }
    };

    return (
        <div className="container" style={{ padding: "20px" }}>
            <h2>Employee List</h2>
            <Link to="/add-employee" className="btn btn-primary" style={{ marginBottom: "10px", display: "inline-block", padding: "5px 10px", background: "#007bff", color: "white", textDecoration: "none" }}>Add Employee</Link>
            <table border="1" style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                    <tr>
                        <th style={{ padding: "8px" }}>ID</th>
                        <th style={{ padding: "8px" }}>Name</th>
                        <th style={{ padding: "8px" }}>Department</th>
                        <th style={{ padding: "8px" }}>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {employees.map((employee) => (
                        <tr key={employee.id}>
                            <td style={{ padding: "8px" }}>{employee.id}</td>
                            <td style={{ padding: "8px" }}>{employee.name}</td>
                            <td style={{ padding: "8px" }}>{employee.department}</td>
                            <td style={{ padding: "8px" }}>
                                <Link to={`/employees/${employee.id}`} style={{ marginRight: "10px" }}>View Details</Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default EmployeeList;
