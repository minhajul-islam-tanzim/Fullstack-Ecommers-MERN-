
"use client";

import { getCart } from "@/services/cartService";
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
        setError("Failed to fetch cart");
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
    return <p>Your cart is empty</p>;
  }

  return (
    <div className="max-w-5xl mx-auto p-5">
      <h1 className="text-2xl font-bold mb-6">
        My Cart ({cart.items.length})
      </h1>

      <div className="space-y-5">
        {cart.items.map((item: any) => (
          <div
            key={item._id}
            className="flex flex-col sm:flex-row gap-5 border p-4 rounded-lg"
          >
            {/* Product Image */}
            <div className="w-32 h-36 shrink-0">
              {item.productId?.mainImage?.url && (
                <img
                  src={item.productId.mainImage.url}
                  alt={item.productId.name || "Product"}
                  className="w-full h-full object-cover rounded"
                />
              )}
            </div>

            {/* Product Details */}
            <div className="flex-1 space-y-2">
              <h2 className="text-lg font-semibold">
                {item.productId?.name}
              </h2>

              <p>
                Price: ৳{item.productId?.price}
              </p>

              <p>Quantity: {item.quantity}</p>

              <p>Size: {item.size}</p>

              <p>Color: {item.color}</p>

              <p className="font-semibold">
                total: ৳
                {(item.productId?.price || 0) * item.quantity}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CartItem;
