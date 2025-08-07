"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";

export default function ProtectedRoute({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;

    const user = localStorage.getItem("user");

    const loggedOutPath = [
      "/admin/login",
      "/admin/forgot-password",
      "/admin/reset-password",
    ];

    if (!user && pathname === "/admin/register") {
      router.push("/admin/register");
      return;
    } else if (!user && pathname === "/admin/reset-password") {
      router.push("/admin/reset-password");
      return;
    } else if (!user && pathname === "/admin/forgot-password") {
      router.push("/admin/forgot-password");
      return;
    } else if (!user && pathname.startsWith("/")) {
      router.push("/admin/login");
      return;
    }

    if (user && loggedOutPath.includes(pathname)) {
      router.push("/");
      return;
    }
  }, [pathname, router, isClient]);

  if (!isClient) {
    return null;
  }

  return children;
}
