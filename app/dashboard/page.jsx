"use client";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();

  const handleLogout = async () => {
    await fetch("/api/logout");
    router.push("/login");
  };

  return (
    <div className="p-5 text-center">
      <h1 className="text-2xl font-bold">Welcome to Dashboard 🎉</h1>
      <button
        onClick={handleLogout}
        className="bg-red-500 text-white p-2 mt-5"
      >
        Logout
      </button>
    </div>
  );
}
