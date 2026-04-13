import { useState, useEffect } from "react";

export function useUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      if (!res.ok) {
        throw new Error("Failed to fetch users");
      }
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      setError(err.message);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Calculate dashboard stats
  const stats = {
    totalUsers: users.length,
    activeUsers: Math.floor(users.length * 0.7), // Mock active users (70%)
    totalCompanies: new Set(users.map(user => user.company.name)).size,
    totalCities: new Set(users.map(user => user.address.city)).size
  };

  return {
    users,
    loading,
    error,
    stats,
    refetch: fetchUsers
  };
}