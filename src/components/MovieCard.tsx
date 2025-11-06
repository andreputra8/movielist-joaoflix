import { Link } from "react-router-dom";
import type { Movie } from "../types/movie";
import { getImageUrl } from "../utils/api";

interface MovieCardProps {
  movie: Movie;
  width?: string;
  isFavorite?: boolean;
}

export default function MovieCard({
  movie,
  width = "w-[200px]",
  isFavorite = false,
}: MovieCardProps) {
  const releaseYear = movie.release_date
    ? new Date(movie.release_date).getFullYear().toString()
    : "N/A";

  return (
    <Link
      to={`/movie/${movie.id}`}
      className={`${width} flex-shrink-0 transition-transform duration-200 hover:scale-105`}
      aria-label={`Go to details for ${movie.title}`}
    >
      <div className="relative aspect-[2/3] rounded-lg overflow-hidden shadow-xl group bg-gray-900">
        <img
          src={getImageUrl(movie.poster_path)}
          alt={movie.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end">
          <div className="p-4">
            <h3 className="text-lg font-bold text-white line-clamp-2 mb-1 drop-shadow">
              {movie.title}
            </h3>
            <p className="text-xs text-gray-300">{releaseYear}</p>
          </div>
        </div>
        {isFavorite && (
          <div className="absolute top-2 right-2 bg-red-600 rounded-full p-1 shadow-lg">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-white"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M3.172 5.172a4.002 4.002 0 015.656 0L10 6.343l1.172-1.171a4.002 4.002 0 115.656 5.656l-6.364 6.364a1 1 0 01-1.414 0l-6.364-6.364a4.002 4.002 0 010-5.656z" />
            </svg>
          </div>
        )}
      </div>
    </Link>
  );
}
