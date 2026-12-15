import { useEffect, useState } from "react";
import Customers from "./Customers";
import Repairs from "./Repairs";
import Inventory from "./Inventory";
import GitHubUpdates from "./GitHubUpdates";
import API from "./services/api";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [stats, setStats] = useState({
    customers: 0,
    activeRepairs: 0,
    completedRepairs: 0,
    inventory: 0
  });

  const menuItems = [
    "Dashboard",
    "Customers",
    "Repair Tickets",
    "Inventory",
    "GitHub Updates"
  ];

  useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        const [customers, repairs, inventory] = await Promise.all([
          API.get("/customers"),
          API.get("/repairs"),
          API.get("/inventory")
        ]);

        setStats({
          customers: customers.data.length,
          activeRepairs: repairs.data.filter(
            (repair) => repair.status !== "Completed"
          ).length,
          completedRepairs: repairs.data.filter(
            (repair) => repair.status === "Completed"
          ).length,
          inventory: inventory.data.reduce(
            (total, item) => total + item.quantity,
            0
          )
        });
      } catch (error) {
        console.error("Dashboard data error:", error);
      }
    };

    fetchDashboardStats();
  }, []);

  return (
    <div className="d-flex min-vh-100">
      <aside className="sidebar p-4 text-white">
        <h3 className="fw-bold">Techtronics</h3>
        <p className="small text-white-50">Repair Management</p>
        <hr />

        {menuItems.map((item) => (
          <button
            key={item}
            className={`nav-button ${
              activePage === item ? "active" : ""
            }`}
            onClick={() => setActivePage(item)}
          >
            {item}
          </button>
        ))}
      </aside>

      <main className="flex-grow-1 p-4">
        <h2 className="fw-bold">{activePage}</h2>

        <p className="text-secondary">
          Welcome to the Techtronics Repair Management System.
        </p>

        {activePage === "Dashboard" && (
          <>
            <div className="row g-3 mt-3">
              {[
                ["Total Customers", stats.customers],
                ["Active Repairs", stats.activeRepairs],
                ["Completed Repairs", stats.completedRepairs],
                ["Parts in Inventory", stats.inventory]
              ].map(([title, value]) => (
                <div className="col-md-3" key={title}>
                  <div className="card shadow-sm border-0 p-3">
                    <p className="text-secondary mb-2">{title}</p>
                    <h2 className="fw-bold">{value}</h2>
                  </div>
                </div>
              ))}
            </div>

            <div className="card shadow-sm border-0 mt-4 p-4">
              <h5 className="fw-bold">Recent Activity</h5>
              <p className="text-secondary mb-0">
                Dashboard statistics are connected to the database.
              </p>
            </div>
          </>
        )}

        {activePage === "Customers" && <Customers />}
        {activePage === "Repair Tickets" && <Repairs />}
        {activePage === "Inventory" && <Inventory />}
        {activePage === "GitHub Updates" && <GitHubUpdates />}
      </main>
    </div>
  );
}

export default App;