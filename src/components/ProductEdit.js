import { useState } from "react";

function ProductEdit({ product, onUpdate, onCancel }) {
  const [editProduct, setEditProduct] = useState(product);

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate(editProduct);
  };

  return (
    <div className="card mb-3 shadow-sm">
      <div className="card-body">
        <h5 className="card-title">Edit Product</h5>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            className="form-control mb-2"
            value={editProduct.name}
            onChange={(e) =>
              setEditProduct({ ...editProduct, name: e.target.value })
            }
          />
          <input
            type="number"
            className="form-control mb-2"
            value={editProduct.price}
            onChange={(e) =>
              setEditProduct({ ...editProduct, price: e.target.value })
            }
          />
          <input
            type="text"
            className="form-control mb-2"
            value={editProduct.category}
            onChange={(e) =>
              setEditProduct({ ...editProduct, category: e.target.value })
            }
          />
          <button type="submit" className="btn btn-success me-2">Update</button>
          <button type="button" className="btn btn-secondary" onClick={onCancel}>Cancel</button>
        </form>
      </div>
    </div>
  );
}

export default ProductEdit;
