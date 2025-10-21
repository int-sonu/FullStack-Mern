import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../global/axios";
import AdminDashboard from "./admindashboard";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    product_name: "",
    product_description: "",
    price: "",
    product_brand: "",
    category: "",
    image: "", 
  });

  const [categories, setCategories] = useState([]);
  const [image, setImage] = useState(null); 

  useEffect(() => {
    fetchProduct();
    fetchCategories();
  }, []);

  const fetchProduct = async () => {
    try {
      const res = await api.get(`/admin/products/${id}`);
      const p = res.data;

      setProduct({
        product_name: p.product_name,
        product_description: p.product_description,
        price: p.price,
        product_brand: p.product_brand,
        category: p.category?._id || p.category || "", 
        image: p.image,
      });
    } catch (error) {
      console.error("Error fetching product:", error);
      alert("Failed to load product details");
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await api.get("/admin/categories");
      setCategories(res.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("product_name", product.product_name);
    formData.append("product_description", product.product_description);
    formData.append("price", product.price);
    formData.append("product_brand", product.product_brand);
    formData.append("category", product.category); 
    if (image) formData.append("image", image);

    try {
      await api.put(`/admin/products/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Product updated successfully!");
      navigate("/admin/productdisplay");
    } catch (error) {
      console.error("Error updating product:", error);
      alert("Failed to update product");
    }
  };

  return (
    <div className="flex min-h-screen">
      <AdminDashboard />

      <section className="flex-1 ml-64 p-8 mt-10">
        <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800">
            Edit Product
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <input
              type="text"
              name="product_name"
              value={product.product_name}
              onChange={handleChange}
              placeholder="Enter product name"
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            />

            <textarea
              name="product_description"
              value={product.product_description}
              onChange={handleChange}
              placeholder="Enter product description"
              rows="4"
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            />

            <input
              type="number"
              name="price"
              value={product.price}
              onChange={handleChange}
              placeholder="Enter price"
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            />

            <input
              type="text"
              name="product_brand"
              value={product.product_brand}
              onChange={handleChange}
              placeholder="Enter brand"
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            />

            <select
              name="category"
              value={product.category}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-4 py-2 bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            >
              <option value="">Select a category</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.categoryname}
                </option>
              ))}
            </select>

            <div>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="w-full border border-gray-300 rounded-md px-4 py-2 bg-white"
              />
              {product.image && (
                <img
                  src={`http://localhost:3000/uploads/${product.image}`}
                  alt="Current Product"
                  className="w-24 h-24 object-cover mt-3 rounded-md border"
                />
              )}
            </div>

            <div className="flex justify-center gap-4 mt-6">
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-md transition"
              >
                Update Product
              </button>
              <button
                type="button"
                onClick={() => navigate("/admin/productdisplay")}
                className="bg-gray-500 hover:bg-gray-600 text-white px-5 py-2 rounded-md transition"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default EditProduct;
