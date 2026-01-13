import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import{ toast } from 'react-toastify';  

export default function ProductDetail({ cartitems, setCartitems }) {
    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const { id } = useParams();
    useEffect(() => {fetch(process.env.REACT_APP_API_URL + '/product/' +id)
        .then(res => res.json())
        .then(data => setProduct(data.product));
    }, []);

    function addToCart() {
       const existingItem = cartitems.find(item => item.product._id === product._id);
         if (!existingItem) {
  const newItem = {product, quantity};
       setCartitems((state) => [...state, newItem]);
       toast('Item Added to Cart Successfully',{type: 'success'});
         }  
     
    }

    function increaseQuantity() {
      if (product.stock <= quantity) return;
      setQuantity(quantity + 1);
    }

    function decreaseQuantity() {
      if (1 >= quantity) return;
      setQuantity(quantity - 1);
    }       
  return (
   product && <div className="container container-fluid">
      <div className="row d-flex justify-content-around">
        
        {/* Product Image */}
        <div className="col-12 col-lg-5 img-fluid" id="product_image">
          <img
            src={product.images[0].image}
            alt="Dell Inspiron Laptop"
            height="500"
            width="500"
          />
        </div>

        {/* Product Details */}
        <div className="col-12 col-lg-5 mt-5">
          <h3>{product.name}</h3>
          <p id="product_id">Product # {product._id}</p>

          <hr />

          {/* Rating */}
          <div className="rating-outer">
            <div className="rating-inner" style={{width: `${product.ratings/5 *100}%`}}></div>
          </div>

          <hr />

          {/* Price & Quantity */}
          <p id="product_price">${product.price}</p>

          <div className="stockCounter d-inline">
            <span className="btn btn-danger minus" onClick={decreaseQuantity}>-</span>

            <input
              type="number"
              className="form-control count d-inline"
              value={quantity}
              readOnly
            />

            <span className="btn btn-primary plus" onClick={increaseQuantity}>+</span>
          </div>

          <button
            type="button"
            id="cart_btn"
            className="btn btn-primary d-inline ml-4"
            onClick={addToCart}
            disabled={product.stock===0}
          >
            Add to Cart
          </button>

          <hr />

          {/* Stock Status */}
          <p>
            Status: <span id="stock_status"className={product.stock > 0 ? "text-success" : "text-danger"}>
                {product.stock > 0 ? "In Stock" : "Out of Stock"}</span>
          </p>

          <hr />

          {/* Description */}
          <h4 className="mt-2">Description:</h4>
          <p>
            {product.description}
          </p>

          <hr />

          {/* Seller */}
          <p id="product_seller" className="mb-3">
            Sold by: <strong>{product.seller}</strong>
          </p>

          <div className="rating w-50"></div>
        </div>
      </div>
    </div>
  );
}
