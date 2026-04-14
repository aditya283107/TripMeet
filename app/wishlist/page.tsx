"use client";

import { useUserStore } from "@/store/userStore";

export default function WishlistPage() {
  const { wishlist, removeFromWishlist } = useUserStore();

  return (
    <div className="p-10 space-y-4">

      <h1 className="text-2xl font-bold">My Wishlist ❤️</h1>

      {wishlist.length === 0 ? (
        <p>No items saved</p>
      ) : (
        wishlist.map((item, i) => (
          <div key={i} className="p-3 border rounded flex justify-between">
            <span>{item}</span>

            <button
              onClick={() => removeFromWishlist(item)}
              className="text-red-500"
            >
              Remove
            </button>
          </div>
        ))
      )}

    </div>
  );
}