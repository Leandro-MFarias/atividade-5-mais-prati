import { useEffect } from "react";
import { useFavorites } from "../context/useFavorite";
import { useQuery } from "@tanstack/react-query";
import { detailsMovie } from "../services/api";
import { Link } from "react-router";

import { IoTrashBinSharp } from "react-icons/io5";

export function FavoritesMovies() {
  const { favorites, setFavorites } = useFavorites();

  const { data } = useQuery({
    queryKey: ["favMovie", favorites],
    queryFn: async () => {
      if (!favorites || favorites.length === 0) return [];
      const movies = await Promise.all(favorites.map((id) => detailsMovie(id)));
      return movies;
    },
    enabled: favorites.length > 0,
  });

  useEffect(() => {
    const stored = localStorage.getItem("movies");
    if (!stored) return;
    const parsed = JSON.parse(stored);
    setFavorites(parsed);
  }, []);

  useEffect(() => {
    localStorage.setItem("movies", JSON.stringify(favorites));
  }, [favorites]);

  function deleteMovie(movieId) {
    const newList = favorites.filter((movie) => movie !== movieId);
    setFavorites(newList);
  }

  return (
    <>
      {favorites.length === 0 ? (
        <div className="flex items-center justify-center h-[80vh]">
          <p>Adicione um filme nos favoritos para apacer aqui!</p>
        </div>
      ) : (
        <div className="px-10 my-10 flex justify-center flex-wrap gap-6">
          {data &&
            data.map((movie) => (
              <div
                key={movie.id}
                className="space-y-4 w-80 h-[430px] rounded-md px-10 py-4 border border-zinc-600 bg-neutral-700/60"
              >
                <Link
                  to={`/details-movie/${movie.id}`}
                  className="flex flex-col items-center space-y-4"
                >
                  <img
                    src={`https://image.tmdb.org/t/p/original/${movie.poster_path}`}
                    alt=""
                    className="w-52 h-72 rounded-xl hover:-translate-y-1 transition duration-150 ease-in"
                  />

                  <p className="flex-1 space-x-12 text-center font-bold">
                    {movie.title}
                  </p>
                </Link>
                <button
                  className="bg-red-600/80 w-full rounded-md py-2 hover:bg-red-600 transition duration-150 ease-in-out cursor-pointer"
                  onClick={() => deleteMovie(movie.id)}
                >
                  <IoTrashBinSharp className="text-2xl w-full" />
                </button>
              </div>
            ))}
        </div>
      )}
    </>
  );
}
