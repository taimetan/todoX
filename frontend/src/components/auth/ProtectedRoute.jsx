import { useAuthStore } from "@/stores/useAuthStore";
import { Navigate, Outlet } from "react-router";

export default function ProtectedRoute() {
  const accessToken = useAuthStore((state) => state.accessToken);
  const isInitializing = useAuthStore((state) => state.isInitializing);

  // Đang kiểm tra session → chưa render gì cả
  if (isInitializing) {
    return (
      <div className="flex h-screen items-center justify-center">
        <span>Đang tải...</span>
      </div>
    );
  }

  // Đã xong → kiểm tra có token không
  return accessToken ? <Outlet /> : <Navigate to="/signin" replace />;
}
