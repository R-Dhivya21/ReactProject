import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./component/sidebar";
import Header from "./component/header";
import "./dashboard/dashboard.css";

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="dashboard">
      <Sidebar isOpen={sidebarOpen} closeSidebar={closeSidebar} />

      <div className="main">
        <Header onMenuClick={toggleSidebar} />

        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
