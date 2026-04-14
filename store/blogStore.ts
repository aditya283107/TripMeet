import { create } from "zustand";

type Blog = {
  id: number;
  title: string;
  content: string;
  category: string;
};

type BlogStore = {
  blogs: Blog[];
  addBlog: (blog: Blog) => void;
  loadBlogs: () => void;
};

export const useBlogStore = create<BlogStore>((set) => ({
  blogs: [],

  addBlog: (blog) =>
    set((state) => {
      const updated = [blog, ...state.blogs];
      localStorage.setItem("blogs", JSON.stringify(updated));
      return { blogs: updated };
    }),

  loadBlogs: () => {
    const stored = localStorage.getItem("blogs");
    if (stored) set({ blogs: JSON.parse(stored) });
  },
}));