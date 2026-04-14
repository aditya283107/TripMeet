import Sidebar from "@/components/admin/Sidebar";

export default function AdminLayout({ children }: any) {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-6">{children}</div>
    </div>
  );
}