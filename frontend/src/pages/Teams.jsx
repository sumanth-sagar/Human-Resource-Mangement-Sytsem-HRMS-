import React, { useEffect, useState } from "react";
import api from "../services/api";
import TeamForm from "../components/TeamForm";

export default function Teams() {
  const [teams, setTeams] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [error, setError] = useState(null);
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [members, setMembers] = useState([]);

  const fetch = async () => {
    try {
      const [tRes, eRes] = await Promise.all([api.get("/teams"), api.get("/employees")]);
      setTeams(tRes.data);
      setEmployees(eRes.data);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  useEffect(() => { fetch(); }, []);

  const createTeam = async (data) => {
    try {
      await api.post("/teams", data);
      fetch();
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  const loadMembers = async (teamId) => {
    try {
      const res = await api.get(`/teams/${teamId}`);
      setSelectedTeam(teamId);
      setMembers(res.data.members || []);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  const addMember = async () => {
    if (!selectedTeam || !selectedEmployee) return;
    try {
      await api.post("/teams/members", { teamId: selectedTeam, employeeId: selectedEmployee });
      loadMembers(selectedTeam);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  const removeMember = async (employeeId) => {
    try {
      await api.delete("/teams/members", { data: { teamId: selectedTeam, employeeId } });
      loadMembers(selectedTeam);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="container">
      <h2>Teams</h2>

      <h3>Create Team</h3>
      <TeamForm onSubmit={createTeam} />

      <hr />

      <h3>Teams List</h3>
      {teams.map((t) => (
        <div key={t._id}>
          <strong>{t.name}</strong>
          <button onClick={() => loadMembers(t._id)}>View Members</button>
        </div>
      ))}

      {selectedTeam && (
        <div>
          <h3>Members</h3>
          <select onChange={(e) => setSelectedEmployee(e.target.value)} defaultValue="">
            <option value="">Select employee to add</option>
            {employees.map((emp) => (
              <option value={emp._id} key={emp._id}>
                {emp.name}
              </option>
            ))}
          </select>
          <button onClick={addMember}>Add Member</button>

          <ul>
            {members.map((m) => (
              <li key={m._id}>
                {m.name}
                <button onClick={() => removeMember(m._id)}>Remove</button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}