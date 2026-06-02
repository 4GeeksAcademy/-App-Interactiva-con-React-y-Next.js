"use client";

import { Suspense, useEffect } from "react";

import ExperienceCard from "@/components/ExperienceCard";
import FilterBar from "@/components/FilterBar";
import SearchBar from "@/components/SearchBar";
import { useFavorites } from "@/context/FavoritesContext";
import { useExperienceFilters } from "@/hooks/useExperienceFilters";

export default function ExperiencesPage() {
  return (
    <Suspense fallback={<ExperiencesFallback />}>
      <ExperiencesContent />
    </Suspense>
  );
}

function ExperiencesContent() {
  const { isFavorite, toggleFavorite } = useFavorites();
  const {
    search,
    category,
    destination,
    filteredExperiences,
    setSearch,
    setCategory,
    setDestination,
  } = useExperienceFilters();

  useEffect(() => {
    document.title = `Experiences (${filteredExperiences.length}) | Wanderlust Explorer`;
  }, [filteredExperiences.length]);

  return (
    <section className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
          Experiences
        </h1>
        <p className="max-w-2xl text-zinc-600">
          Explora 100 experiencias alrededor del mundo y guarda tus favoritas para
          revisarlas despues.
        </p>
      </header>

      <div className="grid gap-4">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Buscar por titulo"
        />
        <FilterBar
          selectedCategory={category}
          onCategoryChange={setCategory}
          destination={destination}
          onDestinationChange={setDestination}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filteredExperiences.map((experience) => (
          <ExperienceCard
            key={experience.id}
            experience={experience}
            isFavorite={isFavorite(experience.id)}
            onToggleFavorite={toggleFavorite}
          />
        ))}
      </div>

      {filteredExperiences.length === 0 ? (
        <div className="rounded-2xl border border-zinc-200 bg-white px-6 py-10 text-center shadow-sm">
          <p className="text-base font-medium text-zinc-800">No se encontraron resultados</p>
          <p className="mt-2 text-sm text-zinc-600">
            Prueba con otro titulo, categoria o destino.
          </p>
        </div>
      ) : null}
    </section>
  );
}

function ExperiencesFallback() {
  return (
    <section className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
          Experiences
        </h1>
        <p className="max-w-2xl text-zinc-600">Cargando experiencias...</p>
      </header>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="h-72 animate-pulse rounded-2xl border border-zinc-200 bg-white"
          />
        ))}
      </div>
    </section>
  );
}
