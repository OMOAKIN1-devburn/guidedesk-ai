import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { LifeBuoy, Menu, X } from 'lucide-react';
import Container from './Container';

const links = [
  { to: '/help', label: 'Help centre' },
  { to: '/assistant', label: 'AI assistant' },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-line bg-ivory">
      <Container className="flex items-center justify-between py-2">
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="flex min-h-11 items-center gap-3 font-heading text-xl font-extrabold"
        >
          <span className="grid size-9 place-items-center rounded-md bg-charcoal text-ivory">
            <LifeBuoy aria-hidden className="size-5" />
          </span>
          GuideDesk AI
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-2 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `inline-flex min-h-11 items-center border-b-2 px-3 text-lg font-medium ${
                  isActive ? 'border-teal text-teal' : 'border-transparent hover:text-teal'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-md border border-line md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
        </button>
      </Container>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-line md:hidden">
          <Container className="flex flex-col py-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="flex min-h-14 items-center border-b border-line text-lg font-medium last:border-b-0"
              >
                {l.label}
              </NavLink>
            ))}
          </Container>
        </nav>
      )}
    </header>
  );
}
