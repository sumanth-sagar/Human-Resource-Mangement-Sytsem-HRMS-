import React, { useEffect, useState } from "react";
import api from "../services/api";
import EmployeeForm from "../components/EmployeeForm";

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState(null);

  const fetchEmployees = async () => {
    try {
      const res = await api.get("/employees");
      setEmployees(res.data);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  useEffect(() => { fetchEmployees(); }, []);

  const createEmployee = async (data) => {
    try {
      await api.post("/employees", data);
      fetchEmployees();
      setEditing(null);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  const updateEmployee = async (id, data) => {
    try {
      await api.put(`/employees/${id}`, data);
      fetchEmployees();
      setEditing(null);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete employee?")) return;
    try {
      await api.delete(`/employees/${id}`);
      fetchEmployees();
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="container">
      <h2>Employees</h2>

      <h3>Create</h3>
      <EmployeeForm onSubmit={createEmployee} />

      <hr />

      <h3>List</h3>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <ul>
        {employees.map((e) => (
          <li key={e._id}>
            <strong>{e.name}</strong> — {e.designation} — {e.email}
            <button onClick={() => setEditing(e)}>Edit</button>
            <button onClick={() => remove(e._id)}>Delete</button>
          </li>
        ))}
      </ul>

      {editing && (
        <div>
          <h3>Edit</h3>
          <EmployeeForm
            initial={editing}
            onSubmit={(data) => updateEmployee(editing._id, data)}
          />
          <button onClick={() => setEditing(null)}>Cancel</button>
        </div>
      )}
    </div>
  );
}