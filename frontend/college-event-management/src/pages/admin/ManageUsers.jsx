import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../../components/DashboardLayout";
import adminService from "../../services/adminService";
import { useAuth } from "../../context/AuthContext";
import { capitalize } from "../../utils/helpers";

const ManageUsers = () => {
  const { token, user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [filter, setFilter] = useState("all");

  const fetchUsers = async () => {
    try {
      const data = await adminService.getAllUsers(token);
      setUsers(data.users || []);
    } catch {
      setMessage("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [token]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    try {
      await adminService.deleteUser(id, token);
      setMessage("User deleted");
      fetchUsers();
    } catch (err) {
      setMessage(err.response?.data?.message || "Delete failed");
    }
  };

  const filtered = filter === "all" ? users : users.filter((u) => u.role === filter);

  return (
    <DashboardLayout title="Manage Users">
      <Link to="/admin/dashboard" className="retro-back">← Back to Dashboard</Link>

      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
        <p style={{ fontWeight: 700, color: "#4a4035" }}>{filtered.length} users</p>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} className="retro-select" style={{ width: "auto", minWidth: 160 }}>
          <option value="all">All Roles</option>
          <option value="student">Students</option>
          <option value="organizer">Organizers</option>
          <option value="admin">Admins</option>
        </select>
      </div>

      {message && <div className="retro-success">{message}</div>}
      {loading && <p>Loading...</p>}

      <div className="retro-table-wrap">
        <table className="retro-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>College</th>
              <th style={{ textAlign: "right" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((u) => (
              <tr key={u._id}>
                <td style={{ fontWeight: 700 }}>{u.name}</td>
                <td>{u.email}</td>
                <td><span className="retro-tag">{capitalize(u.role)}</span></td>
                <td>{u.college || "—"}</td>
                <td style={{ textAlign: "right" }}>
                  {u._id !== (currentUser?.id || currentUser?._id) && u.role !== "admin" && (
                    <button type="button" onClick={() => handleDelete(u._id)} className="retro-pill-btn retro-pill-btn--sm">
                      Delete
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!loading && filtered.length === 0 && (
          <p style={{ textAlign: "center", padding: "2rem", color: "#4a4035" }}>No users found.</p>
        )}
      </div>
    </DashboardLayout>
  );
};

export default ManageUsers;
