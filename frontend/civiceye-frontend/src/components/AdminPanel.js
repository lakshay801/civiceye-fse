import React, { useEffect, useState } from "react";
import axios from "axios";
import API_BASE_URL from "../config/api";

export default function AdminPanel() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${API_BASE_URL}/api/admin/users`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }); 

        setUsers(res.data.data || []);
      } catch (error) {  
        const message = error.response?.data?.message || "Failed to load users";
        alert(message);
        setUsers([]);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [token]);

  const handleDelete = async (userId) => {
    try {
      setProcessingId(userId);
      await axios.delete(`${API_BASE_URL}/api/admin/user/${userId}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setUsers((currentUsers) => currentUsers.filter((user) => user._id !== userId));
    } catch (error) {
      const message = error.response?.data?.message || "Failed to delete user";
      alert(message);
    } finally {
      setProcessingId("");
    }
  };

  return (
    <section className="card admin-card">
      <div className="section-head">
        <div>
          <h3>User Access</h3>
          <p className="muted dashboard-copy">
            Review registered accounts and remove users when needed.
          </p>
        </div>
        <span className="badge">{users.length} users</span>
      </div>

      {loading ? (
        <p className="empty-state">Loading registered users...</p>
      ) : users.length === 0 ? (
        <p className="empty-state">No users found yet.</p>
      ) : (
        <div className="admin-user-list">
          {users.map((user) => {
            const isProcessing = processingId === user._id;
            const isAdmin = user.role === "ADMIN";

            return (
              <article key={user._id} className="admin-user-card">
                <div className="admin-user-copy">
                  <div className="admin-user-head">
                    <h4>{user.name}</h4>
                    <div className="admin-badge-row">
                      <span className={`status-chip ${isAdmin ? "status-chip-admin" : ""}`}>
                        {user.role}
                      </span>
                    </div>
                  </div>
                  <p>{user.email}</p>
                </div>

                <div className="admin-actions">
                  {!isAdmin && (
                    <button
                      className="btn btn-secondary"
                      type="button"
                      onClick={() => handleDelete(user._id)}
                      disabled={isProcessing}
                    >
                      {isProcessing ? "Working..." : "Delete"}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
