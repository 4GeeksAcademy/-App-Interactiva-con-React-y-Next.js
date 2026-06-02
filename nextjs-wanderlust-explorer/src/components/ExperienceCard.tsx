"use client";

import Image from "next/image";
import Link from "next/link";

import type { Experience } from "@/types/experience";

type ExperienceCardProps = {
  experience: Experience;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
};

export default function ExperienceCard({
  experience,
  isFavorite,
  onToggleFavorite,
}: ExperienceCardProps) {
  const shortDescription =
    experience.description.length > 110
      ? `${experience.description.slice(0, 107)}...`
      : experience.description;

  return (
    <article className="group overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={experience.imageUrl}
          alt={experience.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>

      <div className="space-y-3 p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-semibold leading-6 text-zinc-900 sm:text-lg">
            {experience.title}
          </h3>
          <button
            type="button"
            onClick={() => onToggleFavorite(experience.id)}
            aria-label={isFavorite ? "Quitar de favoritos" : "Agregar a favoritos"}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/40 focus-visible:ring-offset-2 ${
              isFavorite
                ? "border-rose-200 bg-rose-100 text-rose-600"
                : "border-zinc-200 bg-zinc-100 text-zinc-500 hover:bg-zinc-200"
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill={isFavorite ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M12 21s-7-4.35-9.5-8.15C.75 10.2 1.2 6.8 4.1 5.2A5.4 5.4 0 0 1 12 7.1a5.4 5.4 0 0 1 7.9-1.9c2.9 1.6 3.35 5 1.6 7.65C19 16.65 12 21 12 21Z" />
            </svg>
          </button>
        </div>

        <p className="text-sm text-zinc-600">{shortDescription}</p>

        <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
          <span className="rounded-full bg-zinc-100 px-2 py-1 font-medium text-zinc-700">
            {experience.category}
          </span>
          <span>{experience.destination}</span>
          <span>${experience.price}</span>
          <span>{experience.rating.toFixed(1)} / 5</span>
        </div>

        <Link
          href={`/experiences/${experience.id}`}
          className="inline-flex items-center rounded-lg border border-zinc-300 px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:border-zinc-900 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/40 focus-visible:ring-offset-2"
        >
          Ver detalle
        </Link>
      </div>
    </article>
  );
}
