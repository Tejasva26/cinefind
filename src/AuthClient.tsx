"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "./viewmodels/useAuth";
import AuthForm from "./views/components/AuthForm";
import FloatingTitles from "./views/components/FloatingTitles";
import Header from "./views/components/Header";

export default function AuthClient() {
  const user = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      router.replace("/");
    }
  }, [user, router]);

  if (user) {
    return null;
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-zinc-950 text-stone-200">
      <FloatingTitles />
      <Header user={user} />

      <main className="relative z-10 mx-auto flex min-h-[70vh] max-w-md items-center px-4 py-12">
        <div className="w-full rounded-2xl border border-white/10 bg-zinc-900/80 p-6 shadow-xl">
          <AuthForm />
        </div>
      </main>
    </div>
  );
}