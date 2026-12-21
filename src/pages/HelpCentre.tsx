import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, SearchX } from 'lucide-react';
import Container from '../components/Container';
import SearchBar from '../components/SearchBar';
import { categories } from '../data/content';
import { searchArticles } from '../data/kb';

export default function HelpCentre() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const category = params.get('category') ?? '';
  const results = searchArticles(q, category || undefined);

  const pick = (id: string) => {
    const next = new URLSearchParams(params);
    if (id) next.set('category', id);
    else next.delete('category');
    setParams(next);
  };

  const chip = (active: boolean) =>
    `inline-flex min-h-11 items-center rounded-full border px-4 text-base font-medium ${
      active ? 'border-charcoal bg-charcoal text-ivory' : 'border-line bg-paper hover:border-ink'
    }`;

  return (
    <Container className="py-10 lg:py-14">
      <h1 className="text-3xl font-extrabold sm:text-4xl">Help centre</h1>
      <p className="mt-3 text-lg text-muted">Search the articles or filter by topic.</p>

      <div className="mt-6 max-w-2xl">
        <SearchBar key={q} id="help-search" defaultValue={q} />
      </div>

      <div role="group" aria-label="Filter by topic" className="mt-6 flex flex-wrap gap-2">
        <button type="button" aria-pressed={!category} className={chip(!category)} onClick={() => pick('')}>
          All topics
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={category === c.id}
            className={chip(category === c.id)}
            onClick={() => pick(c.id)}
          >
            {c.title}
          </button>
        ))}
      </div>

      <p role="status" className="mt-8 text-lg text-muted">
        {results.length} {results.length === 1 ? 'article' : 'articles'}
        {q && <> for “{q}”</>}
      </p>

      {results.length > 0 ? (
        <ul className="mt-3 border-t border-line">
          {results.map((a) => (
            <li key={a.slug} className="border-b border-line">
              <Link to={`/help/${a.slug}`} className="flex items-start gap-4 py-5 hover:bg-paper">
                <span className="flex-1">
                  <span className="block font-heading text-xl font-bold">{a.title}</span>
                  <span className="mt-1 block text-lg text-muted">{a.summary}</span>
                  <span className="mt-2 block text-sm font-semibold uppercase tracking-wider text-teal">
                    {categories.find((c) => c.id === a.category)?.title}
                  </span>
                </span>
                <ArrowRight aria-hidden className="mt-1.5 size-5 shrink-0" />
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-6 max-w-xl rounded-xl border border-line bg-paper p-7">
          <SearchX aria-hidden className="size-8 text-teal" />
          <h2 className="mt-3 text-2xl font-extrabold">No matching articles</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-lg">
            <li>Check the spelling or try fewer words.</li>
            <li>Try a more general word, such as “password” or “invoice”.</li>
            <li>Remove the topic filter.</li>
          </ul>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => setParams({})}
              className="min-h-12 rounded-lg border border-line px-6 text-lg font-semibold hover:border-ink"
            >
              Show all articles
            </button>
            <Link
              to="/assistant"
              className="inline-flex min-h-12 items-center justify-center rounded-lg bg-charcoal px-6 text-lg font-semibold text-ivory hover:bg-ink"
            >
              Ask the assistant
            </Link>
          </div>
        </div>
      )}
    </Container>
  );
}