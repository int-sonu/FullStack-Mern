import React, { useEffect, useState } from "react";
import api from "../global/axios";
import AdminDashboard from "./admindashboard";
import { useNavigate, Link, useLocation } from "react-router-dom";

const ProductDisplay = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get("/admin/products");
        setProducts(res.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    if (location.state?.updatedProduct) {
      const updated = location.state.updatedProduct;
      setProducts((prev) =>
        prev.map((p) => (p._id === updated._id ? updated : p))
      );
    }
  }, [location.state]);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await api.delete(`/admin/products/${id}`);
        setProducts(products.filter((product) => product._id !== id));
        alert("Product deleted successfully");
      } catch (error) {
        console.error("Error deleting product:", error);
        alert("Error deleting product");
      }
    }
  };

  const handleEdit = (id) => {
    navigate(`/admin/editproduct/${id}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminDashboard />

<section className="mt-24 ml-64 mr-5 px-6 transition-all duration-300">
        <h2 className="text-3xl font-semibold mb-6 text-center text-gray-800">
          Product List
        </h2>

        <div className="fixed top-24 right-10 z-50">
          <Link
            to="/admin/addproduct"
            className="bg-green-600 text-white px-5 py-2 rounded-md font-medium shadow-md hover:bg-green-700 transition"
          >
            + Add Product
          </Link>
        </div>

        <div className="overflow-x-auto rounded-lg shadow-lg border border-gray-200 bg-white">
          <table className="min-w-full table-auto border-collapse">
            <thead className="bg-[#334155] text-gray-200 uppercase text-sm">
              <tr>
                <th className="px-6 py-3 text-left">Product Name</th>
                <th className="px-6 py-3 text-left">Category</th>
                <th className="px-6 py-3 text-center">Price</th>
                <th className="px-6 py-3 text-center">Image</th>
                <th className="px-6 py-3 text-left">Description</th>
                <th className="px-6 py-3 text-left">Brand</th>
                <th className="px-6 py-3 text-center">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200">
              {products.length > 0 ? (
                products.map((product) => (
                  <tr key={product._id} className="hover:bg-gray-50">
                    <td className="px-6 py-3 text-gray-800 font-medium">
                      {product.product_name}
                    </td>
                    <td className="px-6 py-3 text-gray-700">
                      {product.Category?.categoryname || "—"}
                    </td>
                    <td className="px-6 py-3 text-center font-semibold">
                      ₹{product.price}
                    </td>
                    <td className="px-6 py-3 text-center">
                      {product.image ? (
                        <img
                          src={`http://localhost:3000/uploads/${product.image}`}
                          alt={product.product_name}
                          className="w-16 h-16 object-cover mx-auto rounded border border-gray-300"
                        />
                      ) : (
                        <span className="text-gray-400 italic">No Image</span>
                      )}
                    </td>
                    <td className="px-6 py-3 max-w-xs truncate">
                      {product.product_description || "—"}
                    </td>
                    <td className="px-6 py-3">{product.product_brand || "—"}</td>
                    <td className="px-6 py-3 text-center">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => handleEdit(product._id)}
                          className="bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700 transition"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(product._id)}
                          className="bg-red-600 text-white px-3 py-1 rounded-md hover:bg-red-700 transition"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="text-center py-6 text-gray-500">
                    No products available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default ProductDisplay;
