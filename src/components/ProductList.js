function ProductList({ products, onDelete, onEdit }) {
  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h5 className="card-title">Product List</h5>
        <table className="table table-striped table-hover">
          <thead className="table-dark">
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th>Category</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center">No Products Found</td>
              </tr>
            ) : (
              products.map((p) => (
                <tr key={p.id}>
                  <td>{p.name}</td>
                  <td>{p.price}</td>
                  <td>{p.category}</td>
                  <td>
                    <button className="btn btn-warning btn-sm me-2" onClick={() => onEdit(p)}>Edit</button>
                    <button className="btn btn-danger btn-sm" onClick={() => {
                      if(window.confirm("Are you sure to delete?")) onDelete(p.id);
                    }}>Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ProductList;
