import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import MovieCard from "./MovieCard";
import type { Movie } from "../types/movie";

interface MovieRowProps {
  title: string;
  movies: Movie[];
}

export default function MovieRow({ title, movies }: MovieRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo =
        direction === "left"
          ? scrollLeft - clientWidth
          : scrollLeft + clientWidth;

      rowRef.current.scrollTo({
        left: scrollTo,
        behavior: "smooth",
      });
    }
  };

  if (!movies.length) return null;

  return (
    <div className="space-y-4 px-2 sm:px-6 mt-8">
      <h2 className="text-2xl font-bold border-b-2 border-red-500 pb-2 mb-1">
        {title}
      </h2>

      <div className="group relative">
        {/* Left Scroll Button */}
        <button
          className="absolute left-0 top-1/2 -translate-y-1/2 z-40 hidden group-hover:flex items-center justify-center bg-black/60 backdrop-blur-sm rounded-full w-10 h-10 transition hover:bg-red-700"
          onClick={() => scroll("left")}
          aria-label="Scroll Left"
          tabIndex={0}
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>

        {/* Horizontal Cards */}
        <div
          ref={rowRef}
          className="flex space-x-6 overflow-x-auto scrollbar-hide scroll-smooth no-scrollbar px-1 pb-4"
        >
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              width="w-[220px] flex-shrink-0"
            />
          ))}
        </div>

        {/* Right Scroll Button */}
        <button
          className="absolute right-0 top-1/2 -translate-y-1/2 z-40 hidden group-hover:flex items-center justify-center bg-black/60 backdrop-blur-sm rounded-full w-10 h-10 transition hover:bg-red-700"
          onClick={() => scroll("right")}
          aria-label="Scroll Right"
          tabIndex={0}
        >
          <ChevronRight className="w-6 h-6 text-white" />
        </button>
      </div>
    </div>
  );
}
