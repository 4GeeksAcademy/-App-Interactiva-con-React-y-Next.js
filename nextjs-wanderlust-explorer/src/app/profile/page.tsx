"use client";

import Link from "next/link";
import { useMemo } from "react";

import { useFavorites } from "@/context/FavoritesContext";
import { experiences } from "@/data/experiences";

const profile = {
  name: "Camila Ortega",
  location: "Medellin, Colombia",
  bio: "Exploradora urbana y amante de rutas culturales, mercados locales y experiencias al aire libre.",
};

export default function ProfilePage() {
  const { favoriteCount } = useFavorites();

  const categories = useMemo(() => {
    return [...new Set(experiences.map((experience) => experience.category))];
  }, []);

  return (
    <section className="space-y-8">
      <header className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="inline-flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-2xl font-bold text-white shadow-sm">
            {profile.name
              .split(" ")
              .map((chunk) => chunk[0])
              .slice(0, 2)
              .join("")}
          </div>

          <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
              {profile.name}
            </h1>
            <p className="text-sm font-medium text-zinc-500">{profile.location}</p>
            <p className="max-w-2xl text-zinc-700">{profile.bio}</p>
          </div>
        </div>
      </header>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <article className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
            Favoritos guardados
          </p>
          <p className="mt-2 text-3xl font-bold text-zinc-900">{favoriteCount}</p>
        </article>

        <article className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
            Experiencias disponibles
          </p>
          <p className="mt-2 text-3xl font-bold text-zinc-900">{experiences.length}</p>
        </article>

        <article className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
            Categorias disponibles
          </p>
          <p className="mt-2 text-3xl font-bold text-zinc-900">{categories.length}</p>
        </article>
      </section>

      <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-zinc-900">Categorias</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {categories.map((category) => (
            <span
              key={category}
              className="rounded-full border border-zinc-300 bg-zinc-50 px-3 py-1 text-sm text-zinc-700"
            >
              {category}
            </span>
          ))}
        </div>

        <Link
          href="/favorites"
          className="mt-6 inline-flex items-center justify-center rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/40 focus-visible:ring-offset-2"
        >
          Ver mis favoritos
        </Link>
      </section>
    </section>
  );
}
