
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const EmployeeDetail = () => {
    const { id } = useParams();
    const [employee, setEmployee] = useState(null);
    const [tasks, setTasks] = useState([]);
    const [newTaskTitle, setNewTaskTitle] = useState("");
    const [newTaskDesc, setNewTaskDesc] = useState("");

    useEffect(() => {
        loadEmployee();
        loadTasks();
    }, [id]);

    const loadEmployee = async () => {
        try {
            const result = await axios.get(`http://localhost:8080/api/employees/${id}`);
            setEmployee(result.data);
        } catch (error) {
            console.error("Error loading employee:", error);
        }
    };

    const loadTasks = async () => {
        try {
            const result = await axios.get(`http://localhost:8080/api/tasks/employee/${id}`);
            setTasks(result.data);
        } catch (error) {
            console.error("Error loading tasks:", error);
        }
    };

    const handleAddTask = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:8080/api/tasks', {
                title: newTaskTitle,
                description: newTaskDesc,
                employeeId: id
            });
            setNewTaskTitle("");
            setNewTaskDesc("");
            loadTasks(); // Reload tasks
        } catch (error) {
            console.error("Error adding task:", error);
        }
    };

    const updateStatus = async (taskId, newStatus) => {
        try {
            await axios.patch(`http://localhost:8080/api/tasks/${taskId}/status`, { status: newStatus });
            loadTasks();
        } catch (error) {
            console.error("Error updating status:", error);
        }
    };

    if (!employee) return <div>Loading...</div>;

    return (
        <div style={{ padding: "20px" }}>
            <h2>{employee.name} - Details</h2>
            <p><strong>Email:</strong> {employee.email}</p>
            <p><strong>Department:</strong> {employee.department}</p>

            <hr />
            <h3>Assigned Tasks</h3>
            <ul style={{ listStyle: "none", padding: 0 }}>
                {tasks.map(task => (
                    <li key={task.id} style={{ border: "1px solid #ddd", margin: "10px 0", padding: "10px" }}>
                        <strong>{task.title}</strong> - {task.status}
                        <p>{task.description}</p>
                        <div>
                            Change Status:
                            <button onClick={() => updateStatus(task.id, 'PENDING')} style={{ margin: "0 5px" }}>Pending</button>
                            <button onClick={() => updateStatus(task.id, 'IN_PROGRESS')} style={{ margin: "0 5px" }}>In Progress</button>
                            <button onClick={() => updateStatus(task.id, 'COMPLETED')} style={{ margin: "0 5px" }}>Completed</button>
                        </div>
                    </li>
                ))}
            </ul>

            <hr />
            <h3>Assign New Task</h3>
            <form onSubmit={handleAddTask}>
                <div style={{ marginBottom: "10px" }}>
                    <label>Title:</label><br />
                    <input type="text" value={newTaskTitle} onChange={(e) => setNewTaskTitle(e.target.value)} required />
                </div>
                <div style={{ marginBottom: "10px" }}>
                    <label>Description:</label><br />
                    <textarea value={newTaskDesc} onChange={(e) => setNewTaskDesc(e.target.value)} />
                </div>
                <button type="submit">Assign Task</button>
            </form>
        </div>
    );
};

export default EmployeeDetail;
