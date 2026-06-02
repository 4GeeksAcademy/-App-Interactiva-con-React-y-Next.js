import Link from "next/link";

export default function Home() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-sky-100 bg-gradient-to-br from-sky-50 via-white to-cyan-50 px-6 py-12 shadow-sm sm:px-10 sm:py-16 lg:px-14 lg:py-20">
      <div className="absolute -top-16 -right-16 h-52 w-52 rounded-full bg-sky-200/40 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-cyan-200/40 blur-3xl" />

      <div className="relative grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="inline-flex rounded-full border border-sky-200 bg-white/80 px-3 py-1 text-xs font-semibold tracking-wide text-sky-700">
            Your next journey starts here
          </p>

          <h1 className="mt-5 max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl">
            Wanderlust Explorer
          </h1>

          <p className="mt-5 max-w-xl text-base leading-7 text-zinc-600 sm:text-lg">
            Descubre experiencias unicas alrededor del mundo, desde aventuras
            al aire libre hasta planes culturales y gastronomicos inolvidables.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/experiences"
              className="inline-flex items-center justify-center rounded-xl bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/40 focus-visible:ring-offset-2"
            >
              Explorar experiencias
            </Link>
            <span className="text-sm text-zinc-500">
              100 experiencias curadas listas para explorar
            </span>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <article className="rounded-2xl border border-white/70 bg-white/90 p-4 shadow-sm backdrop-blur">
            <p className="text-xs font-semibold uppercase tracking-wide text-sky-700">
              Adventure
            </p>
            <h2 className="mt-2 text-lg font-semibold text-zinc-900">
              Alpine Trails and Hidden Valleys
            </h2>
            <p className="mt-1 text-sm text-zinc-600">Queenstown, New Zealand</p>
          </article>

          <article className="rounded-2xl border border-white/70 bg-white/90 p-4 shadow-sm backdrop-blur">
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
              Food
            </p>
            <h2 className="mt-2 text-lg font-semibold text-zinc-900">
              Street Flavors After Sunset
            </h2>
            <p className="mt-1 text-sm text-zinc-600">Bangkok, Thailand</p>
          </article>
        </div>
      </div>
    </section>
  );
}
