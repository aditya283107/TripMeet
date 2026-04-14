import { create } from "zustand";

type Message = {
  user: string;
  text: string;
};

type Expense = {
  title: string;
  amount: number;
};

type Group = {
  id: number;
  title: string;
  destination: string;
  members: number;
  description: string;
  users: string[];
  messages: Message[];
  expenses: Expense[];
};

type GroupStore = {
  groups: Group[];
  addGroup: (group: Group) => void;
  joinGroup: (id: number, user: string) => void;
  sendMessage: (id: number, msg: Message) => void;
  addExpense: (id: number, expense: Expense) => void;
  loadGroups: () => void;
  clearGroups: () => void;
};

export const useGroupStore = create<GroupStore>((set) => ({
  groups: [],

  // ✅ LOAD FROM LOCALSTORAGE
  loadGroups: () => {
    if (typeof window === "undefined") return;

    const stored = localStorage.getItem("groups");
    if (stored) {
      set({ groups: JSON.parse(stored) });
    }
  },

  // ✅ ADD GROUP
  addGroup: (group) =>
    set((state) => {
      const updated = [...state.groups, group];

      if (typeof window !== "undefined") {
        localStorage.setItem("groups", JSON.stringify(updated));
      }

      return { groups: updated };
    }),

  // ✅ JOIN GROUP (NO DUPLICATE USERS)
  joinGroup: (id, user) =>
    set((state) => {
      const updated = state.groups.map((g) => {
        if (g.id !== id) return g;

        // 🚫 prevent duplicate join
        if (g.users.includes(user)) return g;

        return {
          ...g,
          members: g.members + 1,
          users: [...g.users, user],
        };
      });

      if (typeof window !== "undefined") {
        localStorage.setItem("groups", JSON.stringify(updated));
      }

      return { groups: updated };
    }),

  // 💬 SEND MESSAGE
  sendMessage: (id, msg) =>
    set((state) => {
      const updated = state.groups.map((g) =>
        g.id === id
          ? { ...g, messages: [...g.messages, msg] }
          : g
      );

      if (typeof window !== "undefined") {
        localStorage.setItem("groups", JSON.stringify(updated));
      }

      return { groups: updated };
    }),

  // 💸 ADD EXPENSE
  addExpense: (id, expense) =>
    set((state) => {
      const updated = state.groups.map((g) =>
        g.id === id
          ? { ...g, expenses: [...g.expenses, expense] }
          : g
      );

      if (typeof window !== "undefined") {
        localStorage.setItem("groups", JSON.stringify(updated));
      }

      return { groups: updated };
    }),

  // 🧹 CLEAR ALL GROUPS
  clearGroups: () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("groups");
    }
    set({ groups: [] });
  },
}));