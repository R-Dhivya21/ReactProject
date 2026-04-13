import { useUsers } from "../users/useUsers";

export default function Home() {
  const { stats, loading, error } = useUsers();

  if (error) {
    return (
      <>
        <h2>Dashboard</h2>
        <p style={{ color: 'red' }}>Error loading dashboard data: {error}</p>
      </>
    );
  }

  return (
    <>
      <h2>Dashboard</h2>

      {loading ? (
        <p>Loading dashboard data...</p>
      ) : (
        <div className="card-grid">
          <div className="card">
            <h3>Total Users</h3>
            <p className="stat">{stats.totalUsers}</p>
          </div>
          <div className="card">
            <h3>Active Users</h3>
            <p className="stat">{stats.activeUsers}</p>
          </div>
          <div className="card">
            <h3>Total Companies</h3>
            <p className="stat">{stats.totalCompanies}</p>
          </div>
          <div className="card">
            <h3>Cities Covered</h3>
            <p className="stat">{stats.totalCities}</p>
          </div>
        </div>
      )}
    </>
  );
}