import { useState, Fragment } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

export default function Cart({ cartitems, setCartitems }) {
  const [completed, setCompleted] = useState(false);

  function increaseQuantity(id) {
    const newCartItems = cartitems.map(item => {
      if (item.product._id === id) {
        if (item.product.stock === item.quantity) return item;
        return { ...item, quantity: item.quantity + 1 };
      }
      return item;
    });
    setCartitems(newCartItems);
  }

  function decreaseQuantity(id) {
    const newCartItems = cartitems.map(item => {
      if (item.product._id === id) {
        if (item.quantity === 1) return item;
        return { ...item, quantity: item.quantity - 1 };
      }
      return item;
    });
    setCartitems(newCartItems);
  }

  function deleteCartItem(itemId) {
    const newCartItems = cartitems.filter(
      item => item.product._id !== itemId
    );
    setCartitems(newCartItems);
  }

  function placeOrder() {
    fetch(process.env.REACT_APP_API_URL + "/order", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ items: cartitems })

    }).then(() => setCartitems([]));

    setCompleted(true);
    toast.success("Order placed successfully!");
  }

  return cartitems.length > 0 ? (
    <Fragment>
      <div className="container container-fluid">
        <h2 className="mt-5">
          Your Cart: <b>{cartitems.length} items</b>
        </h2>

        <div className="row d-flex justify-content-between">
          <div className="col-12 col-lg-8">
            {cartitems.map(item => (
              <Fragment key={item.product._id}>
                <hr />

                <div className="cart-item">
                  <div className="row">
                    <div className="col-4 col-lg-3">
                      <img
                        src={item.product.images[0].image}
                        alt={item.product.name}
                        height="90"
                        width="115"
                      />
                    </div>

                    <div className="col-5 col-lg-3">
                      <Link to={`/product/${item.product._id}`}>
                        {item.product.name}
                      </Link>
                    </div>

                    <div className="col-4 col-lg-2 mt-4 mt-lg-0">
                      <p id="card_item_price">${item.product.price}</p>
                    </div>

                    <div className="col-4 col-lg-3 mt-4 mt-lg-0">
                      <div className="stockCounter d-inline">
                        <span
                          className="btn btn-danger minus"
                          onClick={() =>
                            decreaseQuantity(item.product._id)
                          }
                        >
                          -
                        </span>

                        <input
                          type="number"
                          className="form-control count d-inline"
                          value={item.quantity}
                          readOnly
                        />

                        <span
                          className="btn btn-primary plus"
                          onClick={() =>
                            increaseQuantity(item.product._id)
                          }
                        >
                          +
                        </span>
                      </div>
                    </div>

                    <div className="col-4 col-lg-1 mt-4 mt-lg-0">
                      <i
                        id="delete_cart_item"
                        className="fa fa-trash btn btn-danger"
                        onClick={() =>
                          deleteCartItem(item.product._id)
                        }
                      ></i>
                    </div>
                  </div>
                </div>

                <hr />
              </Fragment>
            ))}
          </div>

          <div className="col-12 col-lg-3 my-4">
            <div id="order_summary">
              <h4>Order Summary</h4>
              <hr />

              <p>
                Subtotal:{" "}
                <span className="order-summary-values">
                  {cartitems.reduce(
                    (acc, item) => acc + item.quantity,
                    0
                  )}{" "}
                  (Units)
                </span>
              </p>

              <p>
                Est. total:{" "}
                <span className="order-summary-values">
                  $
                  {cartitems.reduce(
                    (acc, item) =>
                      acc + item.product.price * item.quantity,
                    0
                  )}
                </span>
              </p>

              <hr />

              <button
                id="checkout_btn"
                className="btn btn-primary btn-block"
                onClick={placeOrder}
              >
                Place Order
              </button>
            </div>
          </div>
        </div>
      </div>
    </Fragment>
  ) : completed ? (
    <h2 className="mt-5">Thank you for your order!</h2>
  ) : (
    <h2 className="mt-5">Your cart is empty.</h2>
  );
}
