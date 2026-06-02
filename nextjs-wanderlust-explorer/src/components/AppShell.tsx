"use client";

import type { ReactNode } from "react";

import Navbar from "@/components/Navbar";
import { FavoritesProvider } from "@/context/FavoritesContext";

export default function AppShell({ children }: { children: ReactNode }) {
  return (
    <FavoritesProvider>
      <div className="min-h-screen bg-zinc-50 text-zinc-900">
        <Navbar />
        <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8">{children}</main>
      </div>
    </FavoritesProvider>
  );
}
