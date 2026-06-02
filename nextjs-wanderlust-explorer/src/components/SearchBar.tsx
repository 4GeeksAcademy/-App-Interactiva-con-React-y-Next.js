"use client";

type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

export default function SearchBar({
  value,
  onChange,
  placeholder = "Search by destination or title",
}: SearchBarProps) {
  return (
    <div className="w-full space-y-1.5">
      <label htmlFor="experience-search" className="text-sm font-medium text-zinc-700">
        Search experiences
      </label>
      <input
        id="experience-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-900 outline-none transition-colors placeholder:text-zinc-500 focus:border-zinc-900 focus-visible:ring-2 focus-visible:ring-zinc-900/25"
      />
    </div>
  );
}
