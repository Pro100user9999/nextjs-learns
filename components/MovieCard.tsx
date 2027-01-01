import type { Movie, Genre } from '@/types/Movie';
import Image from 'next/image';
import { IMAGE_URL } from '@/service/api';

export interface MovieCardProps {
  movie: Movie;
  genre: Genre[];
}

export default function MovieCard({ movie, genre }: MovieCardProps) {
  const posterUrl = movie.poster_path ? `${IMAGE_URL}/w500${movie.poster_path}` : null;

  const genreNames = genre
    .filter((item) => movie.genre_ids.includes(item.id))
    .map((item) => item.name)
    .join(', ');

  return (
    <article className="flex gap-4 p-4 rounded-lg">
      {posterUrl && (
        <Image
          src={posterUrl}
          alt={movie.title}
          width={200}
          height={300}
          loading="eager"
          className="object-cover rounded-lg shrink-0"
        />
      )}
      <div className="flex flex-col gap-2 min-w-0">
        <h2 className="text-xl font-semibold">{movie.title}</h2>
        <p>{movie.release_date}</p>
        <p>{genreNames}</p>
        <p className="line-clamp-4">{movie.overview}</p>
      </div>
    </article>
  );
}
