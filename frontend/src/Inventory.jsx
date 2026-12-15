
import { useEffect, useState } from "react";
import API from "./services/api";

function Inventory() {
  const [items, setItems] = useState([]);
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    partName: "",
    category: "",
    quantity: 0,
    price: 0
  });

  const fetchItems = async () => {
    try {
      const response = await API.get("/inventory");
      setItems(response.data);
    } catch (error) {
      setMessage("Could not load inventory.");
    }
  };

  useEffect(() => {
    fetchItems();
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
      await API.post("/inventory", {
        ...formData,
        quantity: Number(formData.quantity),
        price: Number(formData.price)
      });

      setFormData({
        partName: "",
        category: "",
        quantity: 0,
        price: 0
      });

      setMessage("Inventory item added successfully!");
      fetchItems();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Could not add inventory item."
      );
    }
  };

  const deleteItem = async (id) => {
    try {
      await API.delete(`/inventory/${id}`);
      setMessage("Inventory item deleted successfully!");
      fetchItems();
    } catch (error) {
      setMessage("Could not delete inventory item.");
    }
  };

  return (
    <div>
      <h2 className="fw-bold mb-4">Inventory Management</h2>

      {message && (
        <div className="alert alert-info">{message}</div>
      )}

      <div className="card border-0 shadow-sm p-4 mb-4">
        <h5 className="fw-bold mb-3">Add Inventory Item</h5>

        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-6">
              <input
                className="form-control"
                name="partName"
                placeholder="Part Name"
                value={formData.partName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6">
              <input
                className="form-control"
                name="category"
                placeholder="Category (e.g. Phone Parts)"
                value={formData.category}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6">
              <input
                className="form-control"
                type="number"
                min="0"
                name="quantity"
                placeholder="Quantity"
                value={formData.quantity}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6">
              <input
                className="form-control"
                type="number"
                min="0"
                step="0.01"
                name="price"
                placeholder="Price ($)"
                value={formData.price}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <button className="btn btn-primary mt-3" type="submit">
            Add Item
          </button>
        </form>
      </div>

      <div className="card border-0 shadow-sm p-4">
        <h5 className="fw-bold mb-3">Inventory Records</h5>

        {items.length === 0 ? (
          <p className="text-secondary">
            No inventory items have been added yet.
          </p>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>Part Name</th>
                  <th>Category</th>
                  <th>Quantity</th>
                  <th>Price</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {items.map((item) => (
                  <tr key={item._id}>
                    <td>{item.partName}</td>
                    <td>{item.category}</td>
                    <td>{item.quantity}</td>
                    <td>${Number(item.price).toFixed(2)}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => deleteItem(item._id)}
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

export default Inventory;
