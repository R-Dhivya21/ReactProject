import { useState } from "react";
import { useUsers } from "./useUsers";
import "./users.css";

export default function Users() {
  const { users, loading, error } = useUsers();
  const [query, setQuery] = useState("");

  const filteredUsers = users.filter((user) => {
    const normalizedQuery = query.toLowerCase();
    return (
      user.name.toLowerCase().includes(normalizedQuery) ||
      user.email.toLowerCase().includes(normalizedQuery) ||
      user.company.name.toLowerCase().includes(normalizedQuery)
    );
  });

  if (error) {
    return (
      <>
        <h2>Users</h2>
        <p style={{ color: 'red' }}>Error: {error}</p>
      </>
    );
  }

  return (
    <>
      <h2>Users</h2>

      <div className="search-row">
        <input
          type="search"
          className="user-search"
          placeholder="Search by name, email, or company"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label="Search users"
        />
        <p className="search-count">
          {query && `${filteredUsers.length} result${filteredUsers.length === 1 ? "" : "s"}`}
        </p>
      </div>

      {loading ? (
        <p>Loading users...</p>
      ) : (
        <div className="user-grid">
          {filteredUsers.map((user) => (
            <div key={user.id} className="card">
              <div>
                <label htmlFor="name">Name:</label>
                <p className="name">{user.name}</p>
              </div>

              <div>
                <label htmlFor="email">Email:</label>
                <p className="email">{user.email}</p>
              </div>

              <div>
                <label htmlFor="company">Company:</label>
                <p className="company">{user.company.name}</p>
              </div>
            </div>
          ))}
          {filteredUsers.length === 0 && !loading && (
            <p className="no-results">No users match your search.</p>
          )}
        </div>
      )}
    </>
  );
} 