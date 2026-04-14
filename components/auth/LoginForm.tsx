"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useUserStore } from "@/store/userStore";
import Button from "@/components/ui/Button";

export default function LoginForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = useUserStore((state) => state.login);
  const router = useRouter();

  const handleLogin = () => {
    // ✅ Validation
    if (!name || !email || !password) {
      alert("All fields required");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    // ✅ Save user
    login({ name, email });

    // ✅ Redirect
    router.push("/dashboard");
  };

  return (
    <div className="w-full max-w-md bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-md">

      {/* TITLE */}
      <h2 className="text-2xl font-bold text-primary dark:text-white text-center">
        Login
      </h2>

      {/* NAME */}
      <input
        type="text"
        placeholder="Name"
        className="mt-4 w-full p-3 border rounded-xl 
                   dark:bg-gray-800 dark:text-white 
                   focus:outline-none focus:ring-2 focus:ring-accent"
        onChange={(e) => setName(e.target.value)}
      />

      {/* EMAIL */}
      <input
        type="email"
        placeholder="Email"
        className="mt-3 w-full p-3 border rounded-xl 
                   dark:bg-gray-800 dark:text-white 
                   focus:outline-none focus:ring-2 focus:ring-accent"
        onChange={(e) => setEmail(e.target.value)}
      />

      {/* PASSWORD */}
      <input
        type="password"
        placeholder="Password"
        className="mt-3 w-full p-3 border rounded-xl 
                   dark:bg-gray-800 dark:text-white 
                   focus:outline-none focus:ring-2 focus:ring-accent"
        onChange={(e) => setPassword(e.target.value)}
      />

      {/* BUTTON */}
      <div className="mt-5">
        <Button size="lg" onClick={handleLogin}>
          Login
        </Button>
      </div>

    </div>
  );
}