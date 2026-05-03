import React from "react";
import { useContext } from "react";
import { CartContext } from "../state/CartProvider";

const Header = () => {
  const { cartItems } = useContext(CartContext);

  const totalItems = cartItems.reduce(
    (acc, item) => acc + item.quantity,
    0
  );

  return (
    <div>
      <h1>My Store</h1>
      <p>Cart: {totalItems}</p>
    </div>
  );
};

export default Header;