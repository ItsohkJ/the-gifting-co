
import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

import { useAuth } from "./authContext.jsx";

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const { user } = useAuth();

  const userKey = user?.email
    ? encodeURIComponent(user.email.toLowerCase())
    : "guest";

  const wishlistStorageKey = `wishlist_${userKey}`;

  const [wishlist, setWishlist] = useState(() => {
    try {
      const savedWishlist = localStorage.getItem(wishlistStorageKey);

      if (savedWishlist !== null) {
        return JSON.parse(savedWishlist);
      }

      // Migrate the old shared wishlist once.
      const oldWishlist = localStorage.getItem("wishlist");

      if (oldWishlist !== null) {
        localStorage.setItem(wishlistStorageKey, oldWishlist);
        localStorage.removeItem("wishlist");
        return JSON.parse(oldWishlist);
      }

      return [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(
      wishlistStorageKey,
      JSON.stringify(wishlist)
    );
  }, [wishlist, wishlistStorageKey]);

  const toggleWishlist = (product) => {
    setWishlist((previousWishlist) => {
      const alreadySaved = previousWishlist.some(
        (item) => item.id === product.id
      );

      if (alreadySaved) {
        return previousWishlist.filter(
          (item) => item.id !== product.id
        );
      }

      return [...previousWishlist, product];
    });
  };

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return useContext(WishlistContext);
}
