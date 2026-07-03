import Navbar from "../components/Navbar";
import { useOrder } from "../context/OrderContext";
import "../styles/planner.css";

function ShowDetailsPage() {
  const { orderLines, grandTotal } = useOrder();

  return (
    <div className="page-shell">
      <div className="page-card">
        <Navbar />
        <div className="page-header">
          <div>
            <h1>Order Details</h1>
            <p>Review every item you selected before confirming your order.</p>
          </div>
        </div>

        <div className="section-card">
          <table className="detail-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Unit Cost</th>
                <th>Quantity</th>
                <th>Total Cost</th>
              </tr>
            </thead>
            <tbody>
              {orderLines.map((item) => (
                <tr key={`${item.category}-${item.id}`}>
                  <td>{item.name}</td>
                  <td>{item.category}</td>
                  <td>₱{item.unitPrice.toLocaleString()}</td>
                  <td>{item.quantity}</td>
                  <td>₱{item.total.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="summary-card">
          <h3>Grand Total</h3>
          <div className="summary-total">₱{grandTotal.toLocaleString()}</div>
          <button className="confirm-btn" style={{ marginTop: 16 }} disabled = {grandTotal === 0}>
            Confirm Order
          </button>
        </div>
      </div>
    </div>
  );
}

export default ShowDetailsPage;