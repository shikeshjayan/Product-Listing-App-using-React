import ProductCard from "./ProductCard"; // Import ProductCard component to display individual products

const ProductList = ({ products }) => {
  return (
    // Container for the list of products with margin, padding, and responsive grid layout
    <div className="mt-32 p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {/* Map through the products array and render a ProductCard for each product */}
      {products.map(product => (
        // Use product.id as a key for efficient rendering and pass product data as props
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductList; // Export ProductList component as default
