import { useQuery } from "@tanstack/react-query";
import { FaHeart } from "react-icons/fa";
import { useParams } from "react-router";
import { detailsMovie } from "../services/api";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { useEffect, useState } from "react";
import { useFavorites } from "../context/useFavorite";

export function Details() {
  const { id } = useParams();

  const [showHeart, setShowHeart] = useState(false);
  const { favorites, setFavorites } = useFavorites();

  const { data, isLoading } = useQuery({
    queryKey: ["details"],
    queryFn: () => detailsMovie(id),
  });

  function addToFavorites(movieId) {
    const exist = favorites.filter((movie) => movie === movieId);
    if (exist.length > 0) return;
    setShowHeart(true);

    setTimeout(() => setShowHeart(false), 1000);
    setFavorites((prev) => [...prev, movieId]);
  }

  useEffect(() => {
    localStorage.setItem("movies", JSON.stringify(favorites));
  }, [favorites]);

  return (
    <div className="relative flex items-center justify-center sm:h-[94vh] text-zinc-300 pt-16 sm:pt-40 md:pt-0 md:pb-0">
      {isLoading ? (
        <AiOutlineLoading3Quarters className="animate-spin text-5xl" />
      ) : (
        <div className="max-w-[90%] lg:max-w-screen mx-auto flex flex-col md:flex-row items-center space-y-6 md:space-x-8">
          <img
            src={`https://image.tmdb.org/t/p/original/${data.poster_path}`}
            alt=""
            className="w-80 md:w-[420px] lg:w-[520px] h-96 md:h-[620px] rounded-xl"
          />
          <div className="flex flex-col space-y-4">
            <h3 className="text-3xl text-center md:text-start font-bold text-white">
              {data.title}
            </h3>

            <p className="max-w-2xl line-clamp-4">
              <span className="text-white text-lg font-bold">Sinopse:</span>
              <br />
              {data.overview}
            </p>

            <p>
              <span className="text-white text-lg font-bold">
                Data de lançamento:
              </span>
              <br />
              {data.release_date}
            </p>

            <div className="self-start">
              <span className="text-white text-lg font-bold">Nota:</span>
              <br />
              <p className="bg-sky-600 rounded-md px-2 py-2 font-bold text-white">
                {data.vote_average.toFixed(2)}
              </p>
            </div>

            {data.credits.crew
              .filter((troop) => troop.job === "Director")
              .map((director) => (
                <p key={director.id}>
                  <span className="text-white text-lg font-bold">Diretor:</span>
                  <br />
                  {director.name}
                </p>
              ))}

            <div className="flex flex-col">
              <p className="text-white text-lg font-bold">Atores</p>
              <div className="flex space-x-2">
                {data.credits.cast.slice(0, 5).map((actor) => (
                  <p key={actor.id}>{actor.name}</p>
                ))}
              </div>
            </div>

            <div className="self-start space-y-0.5">
              <p className="text-white text-lg font-bold">Gêneros:</p>
              <div className="flex space-x-2">
                {data.genres.map((genre) => (
                  <p
                    key={genre.id}
                    className="bg-sky-600 text-white font-bold px-4 py-1 rounded-lg"
                  >
                    {genre.name}
                  </p>
                ))}
              </div>
            </div>
            <button
              className="relative bg-red-700 rounded-md text-white flex justify-center items-center space-x-2 mt-4 py-2 hover:bg-red-600 transition duration-150 ease-in cursor-pointer mb-6"
              onClick={() => addToFavorites(data.id)}
            >
              <FaHeart />
              <p className="font-bold">Favoritos</p>
              {showHeart && (
                <FaHeart className="absolute text-red-600 text-3xl animate-float-heart" />
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
