import { useEffect, useState } from "react";
import { Play, Info } from "lucide-react";
import { Link } from "react-router-dom";
import type { MovieDetails } from "../types/movie";
import { getImageUrl } from "../utils/api";

interface HeroProps {
  movie: MovieDetails;
}

export default function HeroSection({ movie }: HeroProps) {
  const [trailerKey, setTrailerKey] = useState<string | null>(null);

  useEffect(() => {
    if (movie?.videos?.results) {
      const trailer = movie.videos.results.find(
        (video) => video.type === "Trailer"
      );
      setTrailerKey(trailer?.key || null);
    }
  }, [movie.id, movie.videos]);

  const releaseYear = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : "N/A";

  return (
    <div className="relative h-[85vh] w-full overflow-hidden flex items-end pb-20">
      <div className="absolute inset-0">
        {trailerKey ? (
          <iframe
            className="w-full h-full scale-150"
            src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1&mute=1&controls=0&showinfo=0&loop=1&playlist=${trailerKey}&disablekb=1&modestbranding=1`}
            title={`${movie.title} Trailer`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <img
            src={getImageUrl(movie.backdrop_path)}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
      </div>

      <div className="relative z-10 max-w-2xl px-8 py-10 bg-black/60 rounded-xl shadow-xl ml-6">
        <h1 className="text-5xl font-extrabold text-white mb-6 drop-shadow">
          {movie.title}
        </h1>
        {movie.tagline && (
          <p className="italic text-gray-300 mb-4">{movie.tagline}</p>
        )}
        <p className="text-lg text-gray-200 mb-6 line-clamp-3">
          {movie.overview}
        </p>
        <div className="flex flex-wrap gap-4 mb-4">
          <span className="bg-red-700 px-3 py-1 rounded text-white font-semibold">
            {releaseYear}
          </span>
          <span className="bg-yellow-500 px-3 py-1 rounded text-black font-bold">
            {movie.vote_average?.toFixed(1)}
          </span>
          {movie.genres?.map((genre) => (
            <span
              key={genre.id}
              className="px-3 py-1 bg-gray-700 rounded-full text-white text-sm"
            >
              {genre.name}
            </span>
          ))}
        </div>
        <div className="flex gap-4 mt-2">
          <Link
            to={`/movie/${movie.id}`}
            className="flex items-center px-7 py-4 bg-red-600 text-white font-bold text-lg rounded-xl shadow hover:bg-red-700 transition-all gap-2"
          >
            <Play className="w-6 h-6" />
            Play
          </Link>
          <Link
            to={`/movie/${movie.id}`}
            className="flex items-center px-7 py-4 bg-gray-600/80 text-white rounded-xl shadow hover:bg-gray-700 transition-all gap-2"
          >
            <Info className="w-6 h-6" />
            More Info
          </Link>
        </div>
      </div>
    </div>
  );
}
