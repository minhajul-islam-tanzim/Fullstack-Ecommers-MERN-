"use client";

import { getCart } from "@/services/cartService";
import { div } from "framer-motion/client";
import { useEffect, useState } from "react";

const CartItem = () => {
  const [cart, setCart] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const data = await getCart();
        console.log(data);
        setCart(data.cart);
      } catch (error) {
        setError("Faild to fetch error");
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, []);

  if (loading) {
    return <p>Loading cart...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!cart || cart.items.length === 0) {
    return <p>Empty</p>;
  }

  return (
    <div>
      <h1>My cart ({cart.items.length})</h1>

      {cart.items.map((item: any) => {
        <div key={item._id}>
          <h2>{item.productId?.name}</h2>
          <p>Quantity: {item.quantity}</p>
          <p>Size: {item.size}</p>
          <p>Color: {item.color}</p>
        </div>;
      })}
    </div>
  );
};

export default CartItem;
