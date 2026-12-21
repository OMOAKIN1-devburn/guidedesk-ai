import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';

export default function SearchBar({ id = 'search', defaultValue = '' }) {
  const [query, setQuery] = useState(defaultValue);
  const navigate = useNavigate();

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/help?q=${encodeURIComponent(q)}` : '/help');
  };

  return (
    <form role="search" onSubmit={onSubmit} className="flex w-full flex-col gap-3 sm:flex-row">
      <label htmlFor={id} className="sr-only">
        Search help articles
      </label>
      <div className="relative flex-1">
        <Search
          aria-hidden
          className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted"
        />
        <input
          id={id}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Try: reset my password"
          className="h-14 w-full rounded-lg border border-line bg-paper pl-12 pr-4 text-lg placeholder:text-muted"
        />
      </div>
      <button
        type="submit"
        className="h-14 rounded-lg bg-charcoal px-7 text-lg font-semibold text-ivory hover:bg-ink"
      >
        Search
      </button>
    </form>
  );
}