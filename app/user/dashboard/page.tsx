import Sidebar from "@/components/dashboard/Sidebar";

export default function Dashboard() {
  return (
    <div className="min-h-screen flex bg-background dark:bg-gray-950">

      <Sidebar />

      <div className="flex-1 p-6">
        <h1 className="text-3xl font-bold text-primary dark:text-white">
          Dashboard
        </h1>

        <p className="mt-2 text-gray-600 dark:text-gray-300">
          Welcome back 👋
        </p>
      </div>

    </div>
  );
}