import { useContext } from "react";
import { CartContext } from "./CartContext";

function Cart() {
  const { cart, dispatch } = useContext(CartContext);

  return (
    <div>
      <h2>Your Cart</h2>

      {cart.map(item => (
        <div key={item.id} style={{ marginBottom: "12px" }}>
          <h4>{item.name}</h4>
          <p>Price: ₹{item.price}</p>

          <input
            type="number"
            value={item.qty}
            min="1"
            onChange={(e) =>
              dispatch({
                type: "UPDATE_QTY",
                payload: { id: item.id, qty: Number(e.target.value) },
              })
            }
          />

          <button
            onClick={() =>
              dispatch({ type: "REMOVE_ITEM", payload: item.id })
            }
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}

export default Cart;
