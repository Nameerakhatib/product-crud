import { useEffect, useState } from "react";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";
import ProductEdit from "./components/ProductEdit";
import { getProducts, saveProducts } from "./services/productService";

function App() {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    setProducts(getProducts());
  }, []);

  const addProduct = (product) => {
    const newProducts = [...products, { ...product, id: Date.now() }];
    setProducts(newProducts);
    saveProducts(newProducts);
  };

  const deleteProduct = (id) => {
    const newProducts = products.filter((p) => p.id !== id);
    setProducts(newProducts);
    saveProducts(newProducts);
  };

  const updateProduct = (updated) => {
    const newProducts = products.map((p) =>
      p.id === updated.id ? updated : p
    );
    setProducts(newProducts);
    saveProducts(newProducts);
    setEditingProduct(null);
  };

  return (
    <div className="container mt-5">
      <div className="card mb-4 shadow-sm">
        <div className="card-body bg-light text-center">
          <h3 className="mb-0 fw-bold">🛒 Product Management</h3>
          {/* <small className="text-muted">Add, Edit and Delete Products</small> */}
        </div>
      </div>

      {editingProduct ? (
        <ProductEdit
          product={editingProduct}
          onUpdate={updateProduct}
          onCancel={() => setEditingProduct(null)}
        />
      ) : (
        <ProductForm onAdd={addProduct} />
      )}

      <ProductList
        products={products}
        onDelete={deleteProduct}
        onEdit={setEditingProduct}
      />
    </div>
  );
}

export default App;
