
import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:5000/api/applications";

function App() {
  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    company: "",
    role: "",
    applicationDate: new Date().toISOString().split("T")[0],
    status: "Applied",
    notes: "",
  });

  const fetchApplications = async () => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error("Could not load applications");
      const data = await response.json();
      setApplications(data);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm({
      company: "",
      role: "",
      applicationDate: new Date().toISOString().split("T")[0],
      status: "Applied",
      notes: "",
    });
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const url = editingId ? `${API_URL}/${editingId}` : API_URL;
      const method = editingId ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || "Unable to save application");
      }

      resetForm();
      await fetchApplications();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (application) => {
    setEditingId(application._id);
    setForm({
      company: application.company,
      role: application.role,
      applicationDate: application.applicationDate
        ? new Date(application.applicationDate).toISOString().split("T")[0]
        : "",
      status: application.status,
      notes: application.notes || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this application?")) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Unable to delete application");
      await fetchApplications();
    } catch (err) {
      setError(err.message);
    }
  };

  const statuses = ["Applied", "Assessment", "Interview", "Selected", "Rejected"];

  const filteredApplications = applications.filter((app) => {
    const matchesSearch =
      app.company.toLowerCase().includes(search.toLowerCase()) ||
      app.role.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = filter === "All" || app.status === filter;
    return matchesSearch && matchesStatus;
  });

  const countByStatus = (status) =>
    applications.filter((app) => app.status === status).length;

  return (
    <div className="app-container">
      <header className="header">
        <div>
          <h1>Placement Tracker</h1>
          <p>Manage your job applications in one place.</p>
        </div>
        <span className="header-tag">Career Dashboard</span>
      </header>

      <main>
        <section className="stats-grid">
          <div className="stat-card">
            <h3>Total Applications</h3>
            <p>{applications.length}</p>
          </div>
          <div className="stat-card">
            <h3>Applied</h3>
            <p>{countByStatus("Applied")}</p>
          </div>
          <div className="stat-card">
            <h3>Interviews</h3>
            <p>{countByStatus("Interview")}</p>
          </div>
          <div className="stat-card">
            <h3>Selected</h3>
            <p>{countByStatus("Selected")}</p>
          </div>
        </section>

        <section className="form-section">
          <h2>{editingId ? "Edit Application" : "Add New Application"}</h2>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <input
                name="company"
                placeholder="Company name"
                value={form.company}
                onChange={handleChange}
                required
              />

              <input
                name="role"
                placeholder="Job role"
                value={form.role}
                onChange={handleChange}
                required
              />

              <input
                type="date"
                name="applicationDate"
                value={form.applicationDate}
                onChange={handleChange}
                required
              />

              <select name="status" value={form.status} onChange={handleChange}>
                {statuses.map((status) => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>

            <textarea
              name="notes"
              placeholder="Notes (optional)"
              value={form.notes}
              onChange={handleChange}
              rows="3"
            />

            <div className="form-actions">
              <button type="submit">
                {editingId ? "Update Application" : "Add Application"}
              </button>
              {editingId && (
                <button type="button" className="cancel-btn" onClick={resetForm}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="applications-section">
          <h2>Your Applications</h2>

          <div className="filters">
            <input
              placeholder="Search company or role..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="All">All Statuses</option>
              {statuses.map((status) => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>

          {error && <p className="error-message">{error}</p>}

          {loading ? (
            <p>Loading applications...</p>
          ) : filteredApplications.length === 0 ? (
            <p className="empty-message">No applications found. Add your first application above!</p>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Company</th>
                    <th>Role</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Notes</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredApplications.map((app) => (
                    <tr key={app._id}>
                      <td>{app.company}</td>
                      <td>{app.role}</td>
                      <td>{new Date(app.applicationDate).toLocaleDateString()}</td>
                      <td>
                        <span className={`status ${app.status.toLowerCase()}`}>
                          {app.status}
                        </span>
                      </td>
                      <td>{app.notes || "-"}</td>
                      <td className="actions">
                        <button className="edit-btn" onClick={() => handleEdit(app)}>
                          Edit
                        </button>
                        <button className="delete-btn" onClick={() => handleDelete(app._id)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
