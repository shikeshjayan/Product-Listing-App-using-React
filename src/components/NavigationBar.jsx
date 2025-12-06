import { useState } from "react"; // Import useState for managing mobile menu toggle

// NavigationBar component handles search, category filter, and sorting
const NavigationBar = ({
  search,
  setSearch,
  category,
  setCategory,
  sortOrder,
  setSortOrder,
  categories
}) => {
  // State to control mobile menu visibility
  const [open, setOpen] = useState(false);

  return (
    // Main navigation container fixed at top with full width, shadow, and background color
    <nav className="fixed top-0 left-0 w-full z-50 bg-gray-200 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* LOGO */}
        <h1 className="text-xl font-bold text-gray-800">ProductHub</h1>

        {/* DESKTOP FILTERS */}
        <div className="hidden md:flex gap-4 items-center">
          {/* Search input */}
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search..."
            className="px-3 py-2 rounded border border-gray-300"
          />

          {/* Category dropdown */}
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-3 py-2 rounded border border-gray-300"
          >
            {categories.map(c => (
              <option key={c} value={c}>{c.toUpperCase()}</option>
            ))}
          </select>

          {/* Sort order dropdown */}
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="px-3 py-2 rounded border border-gray-300"
          >
            <option value="">Sort</option>
            <option value="low">Low → High</option>
            <option value="high">High → Low</option>
          </select>
        </div>

        {/* MOBILE HAMBURGER BUTTON */}
        <button
          className="md:hidden px-3 py-2 bg-gray-300 rounded"
          onClick={() => setOpen(!open)} // Toggle mobile menu visibility
        >
          ☰
        </button>
      </div>

      {/* MOBILE FILTERS (visible when hamburger is clicked) */}
      {open && (
        <div className="md:hidden bg-gray-200 p-4 space-y-4 shadow-inner">
          {/* Mobile search input */}
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search..."
            className="w-full px-3 py-2 rounded border border-gray-300"
          />

          {/* Mobile category dropdown */}
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3 py-2 rounded border border-gray-300"
          >
            {categories.map(c => (
              <option key={c} value={c}>{c.toUpperCase()}</option>
            ))}
          </select>

          {/* Mobile sort order dropdown */}
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="w-full px-3 py-2 rounded border border-gray-300"
          >
            <option value="">Sort</option>
            <option value="low">Low → High</option>
            <option value="high">High → Low</option>
          </select>
        </div>
      )}
    </nav>
  );
};

export default NavigationBar; // Export NavigationBar as default
