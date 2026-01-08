
import { useState, useEffect } from 'react'
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import Login from './components/Login'
import EmployeeList from './components/EmployeeList'
import EmployeeDetail from './components/EmployeeDetail'
import AddEmployee from './components/AddEmployee'

function App() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const loggedInUser = localStorage.getItem('user');
    if (loggedInUser) {
      setUser(JSON.parse(loggedInUser));
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div>
      <nav style={{ padding: "10px", background: "#f8f9fa", borderBottom: "1px solid #ddd", marginBottom: "20px" }}>
        <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h1 style={{ margin: 0, fontSize: "20px" }}>Employee Task Manager</h1>
          {user && (
            <div>
              <span style={{ marginRight: "10px" }}>Hello, {user.name}</span>
              <button onClick={handleLogout} style={{ background: "red", color: "white", border: "none", padding: "5px 10px" }}>Logout</button>
            </div>
          )}
        </div>
      </nav>

      <Routes>
        <Route path="/login" element={!user ? <Login onLogin={handleLogin} /> : <Navigate to="/employees" />} />

        <Route path="/employees" element={user ? <EmployeeList /> : <Navigate to="/login" />} />
        <Route path="/employees/:id" element={user ? <EmployeeDetail /> : <Navigate to="/login" />} />
        <Route path="/add-employee" element={user ? <AddEmployee /> : <Navigate to="/login" />} />

        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </div>
  )
}

export default App
