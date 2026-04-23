import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios.get("http://localhost:8000/api/products")
      .then(res => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.log(err); // 🔥 debug
        setError("Error fetching data");
        setLoading(false);
      });
  }, []);

  if (loading) return <h2 className="text-center mt-5">Loading...</h2>;
  if (error) return <h2 className="text-danger text-center">{error}</h2>;

  return (
    <div className="container mt-4">
      <h2 className="text-center">Products</h2>

      <div className="row">
        {products.map(p => (
          <div className="col-md-4" key={p._id}>
            <div className="card mb-4">
              <img src={p.image} className="card-img-top" alt="" />
              <div className="card-body">
                <h5>{p.name}</h5>
                <p>₹{p.price}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
