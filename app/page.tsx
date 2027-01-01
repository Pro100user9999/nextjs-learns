import { getMovie, getGenre } from '@/service/movieApi';
import MovieCard from '@/components/MovieCard';

export default async function Page() {
  const [movies, genre] = await Promise.all([getMovie(), getGenre()]);

  return (
    <>
      <main className="bg-white-500">
        <ul className="grid grid-cols-2 gap-4">
          {movies.map((movie) => (
            <li key={movie.id}>
              <MovieCard movie={movie} genre={genre} />
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
