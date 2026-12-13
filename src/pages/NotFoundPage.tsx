import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-center gap-6 px-4 text-center">
      <h1 className="text-4xl font-semibold tracking-tight">Page not found</h1>
      <p className="text-lg text-muted">The page you are looking for is not part of this journey.</p>
      <Link
        to="/"
        className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-canvas transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        Return to the journey
      </Link>
    </main>
  );
}
