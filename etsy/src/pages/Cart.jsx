
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { deleteFromCart, updateQuantity, clearCart } from "../store/cartslice/Cartslice";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleQuantityChange = (id, value) => {
    const quantity = parseInt(value);
    if (quantity < 1) return;
    dispatch(updateQuantity({ id, quantity }));
  };

  const handleDelete = (item) => {
    dispatch(deleteFromCart(item));
  };

  const handleClear = () => {
    dispatch(clearCart());
  };

  if (cartItems.length === 0) {
    return (
      <div className="container text-center py-5">
        <h2>🧺 Your Cart is Empty!</h2>
        <p className="text-muted">Looks like you haven't added anything yet.</p>
        <button
          className="btn btn-danger mt-3"
          onClick={() => navigate("/")}
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4">🧺 Your Cart</h2>

      <div className="row g-4">
       
        <div className="col-lg-8">
          {cartItems.map((item) => (
            <div
              key={item._id}
              className="card mb-3 shadow-sm border-0 rounded-4"
            >
              <div className="row g-0 align-items-center p-3">
               
                <div className="col-3">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="img-fluid rounded"
                    style={{ height: "100px", objectFit: "cover" }}
                  />
                </div>

                <div className="col-6 px-3">
                  <h6 className="fw-bold mb-1">{item.title}</h6>
                  
                  <span className="fw-bold text-success">₹ {item.price}</span>
                </div>

              
                <div className="col-3 text-end d-flex flex-column align-items-end gap-2">
                  <div className="d-flex align-items-center gap-2">
                    <button
                      className="btn btn-outline-secondary btn-sm"
                      onClick={() =>
                        handleQuantityChange(item._id, item.quantity - 1)
                      }
                      disabled={item.quantity <= 1}
                    >
                      −
                    </button>
                    <span className="fw-bold">{item.quantity}</span>
                    <button
                      className="btn btn-outline-secondary btn-sm"
                      onClick={() =>
                        handleQuantityChange(item._id, item.quantity + 1)
                      }
                    >
                      +
                    </button>
                  </div>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(item)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}

          <button className="btn btn-outline-danger mt-2" onClick={handleClear}>
            🗑️ Clear Cart
          </button>
        </div>

     
        <div className="col-lg-4">
          <div className="card shadow-sm border-0 rounded-4 p-4">
            <h5 className="fw-bold mb-3">Order Summary</h5>
            <hr />
            <div className="d-flex justify-content-between mb-2">
              <span>Items ({cartItems.length})</span>
              <span>₹ {totalPrice.toLocaleString()}</span>
            </div>
            <div className="d-flex justify-content-between mb-2">
              <span>Delivery</span>
              <span className="text-success">FREE</span>
            </div>
            <hr />
            <div className="d-flex justify-content-between fw-bold fs-5">
              <span>Total</span>
              <span>₹ {totalPrice.toLocaleString()}</span>
            </div>
            <button className="btn btn-danger w-100 mt-4 fw-bold">
              Proceed to Checkout
            </button>
            <button
              className="btn btn-outline-dark w-100 mt-2"
              onClick={() => navigate("/")}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;

