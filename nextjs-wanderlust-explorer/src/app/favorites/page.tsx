"use client";

import Link from "next/link";
import { useMemo } from "react";

import ExperienceCard from "@/components/ExperienceCard";
import { useFavorites } from "@/context/FavoritesContext";
import { experiences } from "@/data/experiences";

export default function FavoritesPage() {
  const { favoriteIds, isFavorite, toggleFavorite } = useFavorites();

  const favoriteExperiences = useMemo(() => {
    return experiences.filter((experience) => favoriteIds.includes(experience.id));
  }, [favoriteIds]);

  return (
    <section className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
          Favorites
        </h1>
        <p className="max-w-2xl text-zinc-600">
          Tus experiencias guardadas para planear tu siguiente aventura.
        </p>
      </header>

      {favoriteExperiences.length === 0 ? (
        <div className="rounded-2xl border border-zinc-200 bg-white p-8 text-center shadow-sm sm:p-10">
          <p className="text-base font-medium text-zinc-800">
            Todavia no tienes experiencias favoritas.
          </p>
          <p className="mt-2 text-sm text-zinc-600">
            Explora el catalogo y guarda tus experiencias preferidas.
          </p>
          <Link
            href="/experiences"
            className="mt-5 inline-flex items-center justify-center rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/40 focus-visible:ring-offset-2"
          >
            Explorar experiencias
          </Link>
        </div>
      ) : (
        <>
          <div className="flex">
            <Link
              href="/experiences"
              className="inline-flex items-center rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:border-zinc-900 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/40 focus-visible:ring-offset-2"
            >
              Volver a experiencias
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {favoriteExperiences.map((experience) => (
              <ExperienceCard
                key={experience.id}
                experience={experience}
                isFavorite={isFavorite(experience.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
