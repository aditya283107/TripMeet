import { create } from "zustand";

type User = {
  name: string;
  email: string;
  avatar?: string;
};

type UserStore = {
  user: User | null;
  wishlist: string[];

  login: (user: User) => void;
  logout: () => void;
  loadUser: () => void;
  updateAvatar: (avatar: string) => void;

  addToWishlist: (item: string) => void;
  removeFromWishlist: (item: string) => void;
  clearWishlist: () => void;
};

export const useUserStore = create<UserStore>((set, get) => ({
  user: null,
  wishlist: [],

  // 🔐 LOGIN
  login: (user) => {
    localStorage.setItem("user", JSON.stringify(user));
    set({ user });
  },

  // 🚪 LOGOUT
  logout: () => {
    localStorage.removeItem("user");
    localStorage.removeItem("wishlist");
    set({ user: null, wishlist: [] });
  },

  // 🔄 LOAD USER + WISHLIST
  loadUser: () => {
    try {
      const storedUser = localStorage.getItem("user");
      const storedWishlist = localStorage.getItem("wishlist");

      if (storedUser) {
        set({ user: JSON.parse(storedUser) });
      }

      if (storedWishlist) {
        set({ wishlist: JSON.parse(storedWishlist) });
      }
    } catch (err) {
      console.error("Error loading user data", err);
    }
  },

  // 🖼️ UPDATE AVATAR
  updateAvatar: (avatar) =>
    set((state) => {
      if (!state.user) return state;

      const updatedUser = { ...state.user, avatar };
      localStorage.setItem("user", JSON.stringify(updatedUser));

      return { user: updatedUser };
    }),

  // ❤️ ADD TO WISHLIST (NO DUPLICATES)
  addToWishlist: (item) =>
    set((state) => {
      if (state.wishlist.includes(item)) return state;

      const updated = [...state.wishlist, item];
      localStorage.setItem("wishlist", JSON.stringify(updated));

      return { wishlist: updated };
    }),

  // ❌ REMOVE FROM WISHLIST
  removeFromWishlist: (item) =>
    set((state) => {
      const updated = state.wishlist.filter((i) => i !== item);
      localStorage.setItem("wishlist", JSON.stringify(updated));

      return { wishlist: updated };
    }),

  // 🧹 CLEAR WISHLIST
  clearWishlist: () => {
    localStorage.removeItem("wishlist");
    set({ wishlist: [] });
  },
}));