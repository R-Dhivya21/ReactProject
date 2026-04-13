import { Link } from "react-router-dom";

export default function Sidebar({ isOpen, closeSidebar }) {
  return (
    <aside className={`sidebar ${isOpen ? "open" : ""}`}>
      <div className="sidebar-header">Dashboard</div>

      <nav>
        <Link to="/" onClick={closeSidebar}>
          Home
        </Link>
        <Link to="/users" onClick={closeSidebar}>
          Users
        </Link>
      </nav>
    </aside>
  );
}
