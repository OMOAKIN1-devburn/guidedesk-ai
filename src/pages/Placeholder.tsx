import Container from '../components/Container';

export default function Placeholder({ title, stage }: { title: string; stage?: string }) {
  return (
    <Container className="py-16">
      <h1 className="text-4xl font-extrabold">{title}</h1>
      {stage && <p className="mt-4 text-lg text-muted">This page is built in Stage {stage}.</p>}
    </Container>
  );
}