// ProductItem.js
import { useContext } from "react";
import { CartContext } from "./CartContext";

function ProductItem({ product }) {
  const { dispatch } = useContext(CartContext);

  return (
    <div>
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>

      <button
        onClick={() =>
          dispatch({ type: "ADD_ITEM", payload: product })
        }
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductItem;
