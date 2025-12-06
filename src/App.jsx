import { useState } from "react"; // Import useState hook for managing component state
import NavigationBar from "./components/NavigationBar"; // Import the navigation bar component
import ProductList from "./components/ProductList"; // Import the product list component
import productsDatabase from "./data/productsDatabase"; // Import the products database

function App() {
  // Get the products from the first entry in the database
  const products = productsDatabase[0].products;

  // State to store the search input from the user
  const [search, setSearch] = useState("");
  // State to store the selected category filter
  const [category, setCategory] = useState("all");
  // State to store the selected sort order (low to high, high to low)
  const [sortOrder, setSortOrder] = useState("");

  // Generate an array of unique categories including "all"
  const categories = ["all", ...new Set(products.map(p => p.category))];

  // Filter and sort products based on search, category, and sort order
  const filteredProducts = products
    // Filter products by search term in the title (case-insensitive)
    .filter(p => p.title.toLowerCase().includes(search.toLowerCase()))
    // Filter products by selected category (if not "all")
    .filter(p => category === "all" ? true : p.category === category)
    // Sort products by price if sort order is selected
    .sort((a, b) => {
      if (sortOrder === "low") return a.price - b.price; // Low to high
      if (sortOrder === "high") return b.price - a.price; // High to low
      return 0; // No sorting
    });

  return (
    <>
      {/* Navigation bar for search, category selection, and sort order */}
      <NavigationBar
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
        categories={categories} // Pass the categories to display in the dropdown
      />
      {/* Display the filtered and sorted list of products */}
      <ProductList products={filteredProducts} />
    </>
  );
}

export default App; // Export the App component as default
