"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { useParams } from "next/navigation";

import { useFavorites } from "@/context/FavoritesContext";
import { experiences } from "@/data/experiences";

export default function ExperienceDetailPage() {
  const params = useParams<{ id: string }>();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;

  const { isFavorite, toggleFavorite } = useFavorites();
  const experience = experiences.find((item) => item.id === id);

  useEffect(() => {
    if (experience) {
      document.title = `${experience.title} | Wanderlust Explorer`;
      return;
    }

    document.title = "Experience not found | Wanderlust Explorer";
  }, [experience]);

  if (!experience) {
    return (
      <section className="mx-auto max-w-3xl rounded-2xl border border-zinc-200 bg-white p-8 text-center shadow-sm sm:p-10">
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900">
          Experiencia no encontrada
        </h1>
        <p className="mt-3 text-zinc-600">
          No existe una experiencia con el identificador solicitado.
        </p>
        <Link
          href="/experiences"
          className="mt-6 inline-flex items-center justify-center rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/40 focus-visible:ring-offset-2"
        >
          Volver a experiencias
        </Link>
      </section>
    );
  }

  const favorite = isFavorite(experience.id);

  return (
    <article className="space-y-6">
      <Link
        href="/experiences"
        className="inline-flex items-center rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:border-zinc-900 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/40 focus-visible:ring-offset-2"
      >
        Volver a experiencias
      </Link>

      <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm">
        <div className="relative h-64 w-full sm:h-80 lg:h-96">
          <Image
            src={experience.imageUrl}
            alt={experience.title}
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
        </div>

        <div className="space-y-5 p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-2">
              <p className="text-sm font-semibold uppercase tracking-wide text-zinc-500">
                {experience.category}
              </p>
              <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
                {experience.title}
              </h1>
              <p className="text-zinc-600">{experience.destination}</p>
            </div>

            <button
              type="button"
              onClick={() => toggleFavorite(experience.id)}
              aria-label={favorite ? "Quitar de favoritos" : "Agregar a favoritos"}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/40 focus-visible:ring-offset-2 ${
                favorite
                  ? "border-rose-200 bg-rose-100 text-rose-700"
                  : "border-zinc-300 bg-white text-zinc-700 hover:border-zinc-400"
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill={favorite ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M12 21s-7-4.35-9.5-8.15C.75 10.2 1.2 6.8 4.1 5.2A5.4 5.4 0 0 1 12 7.1a5.4 5.4 0 0 1 7.9-1.9c2.9 1.6 3.35 5 1.6 7.65C19 16.65 12 21 12 21Z" />
              </svg>
              {favorite ? "En favoritos" : "Guardar"}
            </button>
          </div>

          <p className="max-w-3xl leading-7 text-zinc-700">{experience.description}</p>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                Precio
              </p>
              <p className="mt-1 text-lg font-semibold text-zinc-900">${experience.price}</p>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                Rating
              </p>
              <p className="mt-1 text-lg font-semibold text-zinc-900">
                {experience.rating.toFixed(1)} / 5
              </p>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                Destino
              </p>
              <p className="mt-1 text-lg font-semibold text-zinc-900">{experience.destination}</p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
