import { Link } from 'react-router-dom';
import { ArrowRight, MessageSquare } from 'lucide-react';
import Container from '../components/Container';
import SearchBar from '../components/SearchBar';
import { categories, popularArticles } from '../data/content';

const steps = [
  { title: 'Search or browse', text: 'Find an article by keyword or pick a topic.' },
  { title: 'Read the steps', text: 'Articles give clear, numbered instructions.' },
  { title: 'Ask the assistant', text: 'Still stuck? Ask in plain words and get an answer from the articles.' },
];

export default function Home() {
  return (
    <>
      <section>
        <Container className="grid gap-10 py-10 lg:py-14">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-teal">
              Support centre
            </p>
            <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">
              Find the answer, or ask the assistant.
              </h1>
            <p className="mt-5 max-w-xl text-lg text-muted sm:text-xl">
              Search the help articles, or ask an AI assistant that answers from the documentation.
            </p>
            <div className="mt-8 max-w-2xl">
              <SearchBar id="home-search" />
            </div>
          </div>

          <aside className="self-start rounded-xl bg-charcoal p-7 text-ivory sm:p-8">
            <MessageSquare aria-hidden className="size-7" />
            <h2 className="mt-4 text-2xl font-extrabold">AI support assistant</h2>
            <p className="mt-3 text-lg text-ivory/85">
              Describe your problem in plain words. The assistant searches the help articles and
              answers from them, using your own AI account through AI Wallet.
            </p>
            <Link
              to="/assistant"
              className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-lg bg-ivory px-6 text-lg font-semibold text-ink hover:bg-white"
            >
              Ask the assistant <ArrowRight aria-hidden className="size-5" />
            </Link>
            <p className="mt-5 text-sm text-ivory/75">
              If the articles don't cover your problem, the assistant says so and points you to
              human support.
            </p>
          </aside>
        </Container>
      </section>

      <section className="border-t border-line">
        <Container className="py-12 lg:py-16">
          <h2 className="text-2xl font-extrabold sm:text-3xl">Browse by topic</h2>
          <ul className="mt-8 grid gap-x-10 border-t border-line md:grid-cols-2">
            {categories.map(({ id, title, description, icon: Icon }) => (
              <li key={id} className="border-b border-line">
                <Link
                  to={`/help?category=${id}`}
                  className="flex min-h-11 items-start gap-4 px-1 py-5 hover:bg-paper"
                >
                  <Icon aria-hidden className="mt-1 size-6 shrink-0 text-teal" />
                  <span>
                    <span className="block font-heading text-lg font-bold">{title}</span>
                    <span className="mt-1 block text-muted">{description}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-t border-line bg-paper">
        <Container className="grid gap-8 py-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 lg:py-16">
          <div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">Popular articles</h2>
            <p className="mt-3 text-lg text-muted">The questions people ask most often.</p>
          </div>
          <ol className="border-t border-line">
            {popularArticles.map((a, i) => (
              <li key={a.slug} className="border-b border-line">
                <Link
                  to={`/help/${a.slug}`}
                  className="flex min-h-14 items-center gap-4 py-4 hover:text-teal"
                >
                  <span className="w-6 font-heading font-bold text-muted">{i + 1}</span>
                  <span className="flex-1 text-lg font-medium">{a.title}</span>
                  <ArrowRight aria-hidden className="size-5 shrink-0" />
                </Link>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-t border-line">
        <Container className="py-12 lg:py-16">
          <h2 className="text-2xl font-extrabold sm:text-3xl">How it works</h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="border-t-2 border-ink pt-4">
                <span className="font-heading text-3xl font-extrabold text-teal">{i + 1}</span>
                <h3 className="mt-2 text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-lg text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </>
  );
}