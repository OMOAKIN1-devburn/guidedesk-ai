import { Fragment } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Container from '../components/Container';
import { categories } from '../data/content';
import { getArticle, type Article as ArticleType, type Block } from '../data/kb';

function renderBlock(b: Block, i: number) {
  switch (b.t) {
    case 'p':
      return <p key={i} className="mt-5 text-lg leading-8">{b.text}</p>;
    case 'h':
      return <h2 key={i} className="mt-10 text-2xl font-extrabold">{b.text}</h2>;
    case 'note':
      return (
        <aside key={i} className="mt-6 rounded-lg border-l-4 border-teal bg-teal-soft p-5 text-lg">
          {b.text}
        </aside>
      );
    case 'steps':
      return (
        <ol key={i} className="mt-5 space-y-4">
          {b.items.map((item, n) => (
            <li key={n} className="flex gap-4">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-charcoal font-heading font-bold text-ivory">
                {n + 1}
              </span>
              <span className="pt-0.5 text-lg leading-8">{item}</span>
            </li>
          ))}
        </ol>
      );
  }
}

export default function Article() {
  const { slug = '' } = useParams();
  const article = getArticle(slug);

  if (!article) {
    return (
      <Container className="py-16">
        <h1 className="text-3xl font-extrabold">Article not found</h1>
        <p className="mt-3 text-lg text-muted">It may have moved or the link may be wrong.</p>
        <Link to="/help" className="mt-6 inline-flex min-h-12 items-center gap-2 text-lg font-semibold text-teal">
          <ArrowLeft aria-hidden className="size-5" /> Back to the help centre
        </Link>
      </Container>
    );
  }

  const category = categories.find((c) => c.id === article.category);
  const related = article.related
    .map(getArticle)
    .filter((a): a is ArticleType => Boolean(a));

  return (
    <Container className="py-10 lg:py-14">
      <Link
        to="/help"
        className="inline-flex min-h-11 items-center gap-2 text-lg font-medium text-teal hover:underline"
      >
        <ArrowLeft aria-hidden className="size-5" /> Help centre
      </Link>

      <article className="mt-4 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-teal">{category?.title}</p>
        <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl lg:text-5xl">{article.title}</h1>
        <p className="mt-4 text-xl text-muted">{article.summary}</p>
        <p className="mt-3 text-sm text-muted">Last updated {article.updated} · Demo content for a fictional app</p>

        <div className="mt-6 border-t border-line">
          {article.body.map((b, i) => (
            <Fragment key={i}>{renderBlock(b, i)}</Fragment>
          ))}
        </div>

        <div className="mt-12 rounded-xl bg-charcoal p-7 text-ivory">
          <h2 className="text-2xl font-extrabold">Still stuck?</h2>
          <p className="mt-2 text-lg text-ivory/85">
            Ask the assistant. If the articles don't cover it, it will tell you and point you to human support.
          </p>
          <Link
            to="/assistant"
            className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-lg bg-ivory px-6 text-lg font-semibold text-ink hover:bg-white"
          >
            Ask the assistant <ArrowRight aria-hidden className="size-5" />
          </Link>
        </div>

        {related.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-extrabold">Related articles</h2>
            <ul className="mt-4 border-t border-line">
              {related.map((r) => (
                <li key={r.slug} className="border-b border-line">
                  <Link to={`/help/${r.slug}`} className="flex min-h-14 items-center justify-between gap-4 py-4 text-lg font-medium hover:text-teal">
                    {r.title}
                    <ArrowRight aria-hidden className="size-5 shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </Container>
  );
}
