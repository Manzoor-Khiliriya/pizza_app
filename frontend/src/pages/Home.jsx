import { useEffect, useState } from "react";
import { api } from "../services/api";
import Sidebar from "../components/Sidebar";
import ProductCard from "../components/ProductCard";
import Cart from "../components/Cart";

export default function Home() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);

  // fetch categories
  useEffect(() => {
    api.get("/categories").then(res => {
      setCategories(res.data);
      if (res.data.length) {
        setSelectedCategory(res.data[0]._id);
      }
    });
  }, []);

  // fetch products by category
  useEffect(() => {
    if (!selectedCategory) return;

    api
      .get(`/products?category=${selectedCategory}`)
      .then(res => setProducts(res.data));
  }, [selectedCategory]);

  return (
    <div className="flex sticky border-t max-w-6xl mx-auto">
      <Sidebar
        categories={categories}
        selectedCategory={selectedCategory}
        onSelect={setSelectedCategory}
      />

      <div className="flex-1 p-4 space-y-4">
        {products.length === 0 && (
          <p className="text-gray-400">No products found</p>
        )}

        {products.map(product => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>

      <Cart />
    </div>
  );
}
