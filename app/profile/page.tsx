"use client";

import { useUserStore } from "@/store/userStore";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ProfilePage() {
  const user = useUserStore((state) => state.user);
  const updateAvatar = useUserStore((state) => state.updateAvatar);
  const router = useRouter();

  useEffect(() => {
    if (!user) router.push("/login");
  }, [user, router]);

  if (!user) return null;

  const handleUpload = (e: any) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      updateAvatar(reader.result as string);
      localStorage.setItem("avatar", reader.result as string);
    };

    reader.readAsDataURL(file);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background dark:bg-gray-950">

      <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow w-full max-w-md text-center">

        <h1 className="text-2xl font-bold mb-4">Profile 👤</h1>

        {/* AVATAR */}
        <div className="flex justify-center mb-4">
          {user.avatar ? (
            <img
              src={user.avatar}
              className="w-24 h-24 rounded-full object-cover"
            />
          ) : (
            <div className="w-24 h-24 rounded-full bg-gray-300 flex items-center justify-center">
              👤
            </div>
          )}
        </div>

        {/* UPLOAD */}
        <input type="file" onChange={handleUpload} />

        <p className="mt-4">{user.name}</p>
        <p className="text-gray-500">{user.email}</p>

      </div>
    </div>
  );
}