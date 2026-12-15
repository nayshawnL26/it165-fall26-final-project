
import { useEffect, useState } from "react";
import API from "./services/api";

function Repairs() {
  const [repairs, setRepairs] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    customer: "",
    device: "",
    issue: "",
    status: "Pending",
    priority: "Medium",
    repairCost: 0
  });

  const fetchData = async () => {
    try {
      const [repairResponse, customerResponse] = await Promise.all([
        API.get("/repairs"),
        API.get("/customers")
      ]);

      setRepairs(repairResponse.data);
      setCustomers(customerResponse.data);
    } catch (error) {
      setMessage("Could not load repair information.");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      await API.post("/repairs", {
        ...formData,
        repairCost: Number(formData.repairCost)
      });

      setFormData({
        customer: "",
        device: "",
        issue: "",
        status: "Pending",
        priority: "Medium",
        repairCost: 0
      });

      setMessage("Repair ticket created successfully!");
      fetchData();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Could not create repair ticket."
      );
    }
  };

  const deleteRepair = async (id) => {
    try {
      await API.delete(`/repairs/${id}`);
      setMessage("Repair ticket deleted successfully!");
      fetchData();
    } catch (error) {
      setMessage("Could not delete repair ticket.");
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/repairs/${id}`, { status });
      setMessage("Repair status updated!");
      fetchData();
    } catch (error) {
      setMessage("Could not update repair status.");
    }
  };

  return (
    <div>
      <h2 className="fw-bold mb-4">Repair Tickets</h2>

      {message && (
        <div className="alert alert-info">{message}</div>
      )}

      <div className="card border-0 shadow-sm p-4 mb-4">
        <h5 className="fw-bold mb-3">Create Repair Ticket</h5>

        {customers.length === 0 ? (
          <p>Please add a customer before creating a repair ticket.</p>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-6">
                <select
                  className="form-select"
                  name="customer"
                  value={formData.customer}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Customer</option>
                  {customers.map((customer) => (
                    <option key={customer._id} value={customer._id}>
                      {customer.firstName} {customer.lastName}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-md-6">
                <input
                  className="form-control"
                  name="device"
                  placeholder="Device (e.g. iPhone 15)"
                  value={formData.device}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-12">
                <textarea
                  className="form-control"
                  name="issue"
                  placeholder="Describe the repair issue"
                  value={formData.issue}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label">Priority</label>
                <select
                  className="form-select"
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </div>

              <div className="col-md-4">
                <label className="form-label">Status</label>
                <select
                  className="form-select"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option>Pending</option>
                  <option>In Progress</option>
                  <option>Completed</option>
                </select>
              </div>

              <div className="col-md-4">
                <label className="form-label">Repair Cost ($)</label>
                <input
                  className="form-control"
                  type="number"
                  min="0"
                  name="repairCost"
                  value={formData.repairCost}
                  onChange={handleChange}
                />
              </div>
            </div>

            <button className="btn btn-primary mt-3" type="submit">
              Create Repair Ticket
            </button>
          </form>
        )}
      </div>

      <div className="card border-0 shadow-sm p-4">
        <h5 className="fw-bold mb-3">Repair Records</h5>

        {repairs.length === 0 ? (
          <p className="text-secondary">No repair tickets available yet.</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Device</th>
                  <th>Issue</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Cost</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {repairs.map((repair) => (
                  <tr key={repair._id}>
                    <td>
                      {repair.customer
                        ? `${repair.customer.firstName} ${repair.customer.lastName}`
                        : "Unknown"}
                    </td>
                    <td>{repair.device}</td>
                    <td>{repair.issue}</td>
                    <td>{repair.priority}</td>
                    <td>
                      <select
                        className="form-select form-select-sm"
                        value={repair.status}
                        onChange={(event) =>
                          updateStatus(repair._id, event.target.value)
                        }
                      >
                        <option>Pending</option>
                        <option>In Progress</option>
                        <option>Completed</option>
                      </select>
                    </td>
                    <td>${repair.repairCost}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => deleteRepair(repair._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Repairs;
