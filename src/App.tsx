import { useEffect, useState, useMemo } from "react";
import "./App.css";
import Card from "./components/card/Card";
import SearchBox from "./components/searchBox/SearchBox";

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  rating: number;
}

function App() {
  const categories = [
    "Books",
    "Clothing",
    "Electronics",
    "Toys",
    "Sports",
    "Home",
    "Beauty",
  ];

  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortByPrice, setSortByPrice] = useState(false);

  // Generate 5000 random products
  function generateProducts() {
    return Array.from({ length: 5000 }, (_, i) => ({
      id: i,
      name: `Product ${i}`,
      price: Math.floor(Math.random() * 1000),
      category: categories[Math.floor(Math.random() * categories.length)],
      rating: Math.floor(Math.random() * 5) + 1,
    }));
  }

  // Load products on mount
  useEffect(() => {
    setProducts(generateProducts());
  }, []);

  // Memoized filtered & sorted products
  const filteredProducts = useMemo(() => {
    console.log("Filtering and sorting products..."); // will only run when dependencies change
    let result = products;

    // Filter by search
    if (search) {
      result = result.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase()),
      );
    }

    // Filter by category
    if (selectedCategory !== "All") {
      result = result.filter(
        (product) => product.category === selectedCategory,
      );
    }

    // Sort by price
    if (sortByPrice) {
      result = [...result].sort((a, b) => a.price - b.price);
    }

    return result;
  }, [products, search, selectedCategory, sortByPrice]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Product List</h1>

      <div className="input_row">
        <SearchBox setSearch={setSearch} />
        {/* Category filter */}
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={{ marginRight: 10 }}
          className="select_box"
        >
          <option value="All">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        {/* Sort toggle */}
        <button onClick={() => setSortByPrice(!sortByPrice)}>
          {sortByPrice ? "Unsort Price" : "Sort by Price"}
        </button>
      </div>

      <p>Total Products: {filteredProducts.length}</p>
      <div className="card_container">
        {/* Render only filtered products */}
        {filteredProducts.slice(0, 50).map((product) => (
          <Card key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default App;
