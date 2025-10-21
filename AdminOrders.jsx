import React, { useEffect, useState } from "react";
import api from "../global/axios";
import AdminDashboard from "./admindashboard";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [statusUpdating, setStatusUpdating] = useState(null);

  const statusOptions = ["Ordered", "Shipped", "Delivered", "Cancelled"];
  const allowedTransitions = {
    Ordered: ["Shipped", "Delivered", "Cancelled"],
    Shipped: ["Delivered", "Cancelled"],
    Delivered: [],
    Cancelled: [],
  };

  const fetchOrders = async () => {
    try {
      const res = await api.get("/admin/order");
      setOrders(res.data.orders);
    } catch (err) {
      console.error("Error fetching orders:", err);
    }
  };

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 5000); 
    return () => clearInterval(interval);
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      setStatusUpdating(orderId);

      setOrders((prev) =>
        prev.map((order) =>
          order._id === orderId ? { ...order, order_status: newStatus } : order
        )
      );

      await api.put(`/admin/order/${orderId}`, { status: newStatus });
      setStatusUpdating(null);
    } catch (err) {
      console.error("Error updating status:", err);
      fetchOrders(); 
      setStatusUpdating(null);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Ordered":
        return "bg-yellow-500";
      case "Shipped":
        return "bg-blue-500";
      case "Delivered":
        return "bg-green-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="flex min-h-screen">
      <AdminDashboard />

      <div className="ml-64 flex-1 p-25">
        <h2 className="text-2xl font-semibold mb-4 text-black">All Orders</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm text-gray-700 border border-gray-200 rounded-lg shadow-lg">
            <thead className="bg-[#334155] text-gray-200 uppercase text-sm">
              <tr>
                <th className="px-5 py-2 text-left">User</th>
                <th className="px-4 py-2 text-left">Items</th>
                <th className="px-4 py-2 text-left">Total</th>
                <th className="px-4 py-2 text-left">Status</th>
                <th className="px-4 py-2 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => {
                const total = order.items.reduce(
                  (acc, item) => acc + item.price * item.quantity,
                  0
                );

                return (
                  <tr
                    key={order._id}
                    className="border-b border-gray-300 hover:bg-gray-100"
                  >
                    <td className="px-4 py-2">
                      {order.user?.username || order.user?.email || "Guest"}
                    </td>
                    <td className="px-4 py-2">
                      {order.items.map((item, i) => (
                        <div key={i}>
                          {item.product_name} x {item.quantity}
                        </div>
                      ))}
                    </td>
                    <td className="px-4 py-2">₹{total}</td>
                    <td className="px-4 py-2">
                      <span
                        className={`px-2 py-1 rounded text-white text-sm font-medium ${getStatusColor(
                          order.order_status
                        )}`}
                      >
                        {order.order_status}
                      </span>
                    </td>
                    <td className="px-4 py-2">
                      <div className="flex flex-wrap gap-2">
                        {statusOptions.map((status) => {
                          const canUpdate =
                            allowedTransitions[order.order_status].includes(status);
                          const isActive = order.order_status === status;

                          return (
                            <button
                              key={status}
                              disabled={
                                statusUpdating === order._id || !canUpdate || isActive
                              }
                              className={`rounded-md text-sm font-medium px-3 py-1.5 transition-colors duration-200 whitespace-nowrap ${
                                isActive
                                  ? "bg-blue-500 text-white"
                                  : canUpdate
                                  ? "bg-gray-600 hover:bg-blue-600 text-gray-200"
                                  : "bg-gray-700 text-gray-400 cursor-not-allowed"
                              }`}
                              onClick={() => handleStatusChange(order._id, status)}
                            >
                              {status}
                            </button>
                          );
                        })}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminOrders;
