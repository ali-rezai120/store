import { useEffect, useState } from "react";

function Home() {
  const [data, setData] = useState([]);
  const [product, setProduct] = useState([]);

  useEffect(() => {
    fetch("data.json")
      .then((res) => res.json())
      .then((json) => setData(json));
  }, []);

  const clickHandler = (id) => {
    const products = data.find((i) => i.id === id);
    const alreadyAdded = product.some((p) => p.id === id);
    if (product && !alreadyAdded) {
      setProduct((p) => [...p, products]);
    }
    console.log(product);
  };

  const decrease = (id) => {
    setProduct((prev) =>
      prev
        .map((p) => (p.id === id ? { ...p, qty: p.qty - 1 } : p))
        .filter((p) => p.qty > 0)
    );
  };

  const increase = (id) => {
    setProduct((item) =>
      item.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i))
    );
  };

  const deleteHandler = (id) => {
    const deleteP = product.filter((p) => p.id !== id);
    setProduct(deleteP);
  };

  return (
    <>
      <h1>Shopping Website</h1>
      <div className="container">
        <div className="store">
          {data.map((i) => (
            <div className="card" key={i.id}>
              <img src={i.image} />
              <div className="card-info">
                <h3>{i.name}</h3>
                <div className="prices">
                  <span>$ {i.price}</span>
                  <button onClick={() => clickHandler(i.id)}>+</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <section className="cart">
          <h3>Cart</h3>
          <section className="card-list">
            {product.length === 0 ? (
              <h5>Empty</h5>
            ) : (
              product.map((i) => (
                <div className="cart-p" key={i.id}>
                  <img src={i.image} />
                  <div className="info">
                    <h4>{i.name}</h4>
                    <span>$ {i.price}</span>
                  </div>
                  <div className="control">
                    <div>
                      <button onClick={() => decrease(i.id)}>-</button>
                      <span>{i.qty}</span>
                      <button onClick={() => increase(i.id)}>+</button>
                    </div>
                    <button onClick={() => deleteHandler(i.id)}>Remove</button>
                  </div>
                </div>
              ))
            )}
          </section>
          <section className="total-price">
            Total Price:
            <span>
              {!product.length
                ? 0
                : product.reduce((sum, p) => sum + +p.price * p.qty, 0)}
              $
            </span>
          </section>
        </section>
      </div>
    </>
  );
}

export default Home;
