import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const CategoryProducts = () => {
  const { categoryId } = useParams();
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!categoryId) return;

    const fetchProducts = async () => {
      try {
        const res = await fetch(`http://localhost:3000/categories/${categoryId}/products`)
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        console.error(err);
        setProducts([]);
      }
    };
    fetchProducts();
  }, [categoryId]);

  if (!products.length) return <p className="text-center mt-10">No products found in this category.</p>;

  return (
    <div className="px-6 lg:px-20 py-12">
      <h2 className="text-3xl font-semibold mb-8 text-center">Products in This Category</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map(prod => (
          <div
            key={prod._id}
            onClick={() => navigate(`/products/${prod._id}`)}
            className="border border-gray-300 rounded-lg p-4 text-center shadow hover:shadow-lg cursor-pointer"
          >
            <img
              src={`http://localhost:3000/uploads/${prod.image}`}
              alt={prod.product_name}
              className="w-full h-40 object-cover rounded-md mb-4"
            />
            <h3 className="font-bold text-lg mb-2">{prod.product_name}</h3>
            <p className="font-bold text-green-600 text-md">₹{prod.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryProducts;
