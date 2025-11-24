import React, { useState } from "react";

export default function TeamForm({ onSubmit, initial = {} }) {
  const [name, setName] = useState(initial.name || "");

  const submit = (e) => {
    e.preventDefault();
    onSubmit({ name });
  };

  return (
    <form onSubmit={submit}>
      <input placeholder="Team name" value={name} onChange={(e) => setName(e.target.value)} required />
      <button type="submit">Create</button>
    </form>
  );
}