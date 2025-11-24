import React, { useState, useContext } from "react";
import api from "../services/api";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function RegisterOrg() {
  const [form, setForm] = useState({
    organisationName: "",
    name: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState(null);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const res = await api.post("/auth/register", form);
      const { user, token } = res.data;
      login({ user, token });
      navigate("/employees");
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="container">
      <h2>Register Organisation</h2>
      <form onSubmit={submit}>
        <input name="organisationName" placeholder="Organisation Name" value={form.organisationName} onChange={onChange} required />
        <input name="name" placeholder="Your name" value={form.name} onChange={onChange} required />
        <input name="email" placeholder="Email" value={form.email} onChange={onChange} required type="email" />
        <input name="password" placeholder="Password" value={form.password} onChange={onChange} required type="password" />
        <button type="submit">Register</button>
      </form>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
