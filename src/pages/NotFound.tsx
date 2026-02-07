import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="pt-32 pb-20 px-4 flex flex-col items-center justify-center min-h-[60vh]">
      <h1 className="text-6xl md:text-8xl font-black text-foreground mb-2">404</h1>
      <p className="text-xl text-muted-foreground mb-8">Page not found</p>
      <Link
        to="/"
        className="text-casino-gold font-semibold hover:underline"
      >
        Back to home
      </Link>
    </div>
  );
}
