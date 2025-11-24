import React, { useState } from "react";

export default function EmployeeForm({ onSubmit, initial = {} }) {
  const [form, setForm] = useState({
    name: initial.name || "",
    email: initial.email || "",
    phone: initial.phone || "",
    designation: initial.designation || "",
  });

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={submit}>
      <input name="name" placeholder="Name" value={form.name} onChange={handle} required />
      <input name="email" placeholder="Email" value={form.email} onChange={handle} />
      <input name="phone" placeholder="Phone" value={form.phone} onChange={handle} />
      <input name="designation" placeholder="Designation" value={form.designation} onChange={handle} />
      <button type="submit">Save</button>
    </form>
  );
}