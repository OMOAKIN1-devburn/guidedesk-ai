import status from '../../data/status.json';
import { Link } from 'react-router-dom';
import Container from './Container';

export default function Footer() {
  return (
    <footer className="border-t border-line bg-paper">
      <Container className="flex flex-col gap-6 py-10 md:flex-row md:justify-between">
        <div className="max-w-md">
          <p className="font-heading text-lg font-extrabold">GuideDesk AI</p>
          <p className="mt-2 text-muted">
            A demo project: a support centre with an AI assistant. The articles describe a
            fictional service.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 text-base">
            <span aria-hidden className="size-2.5 rounded-full bg-teal" />
            Demo status: {status.overall === 'operational' ? 'All systems operational' : 'Some services affected'}
            </p>
        </div>
        <nav aria-label="Footer" className="flex flex-col">
          <Link to="/help" className="inline-flex min-h-11 items-center hover:text-teal">
            Help centre
          </Link>
          <Link to="/assistant" className="inline-flex min-h-11 items-center hover:text-teal">
            AI assistant
          </Link>
        </nav>
      </Container>
    </footer>
  );
}