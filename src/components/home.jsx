import { queryOptions, useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchData } from "../services/api";
import { Link } from "react-router";
import { useEffect, useState } from "react";

import { AiOutlineLoading3Quarters } from "react-icons/ai";

export function Home() {
  const [page, setPage] = useState(1);
  const queryClient = useQueryClient();

  function moviesOptions(pageNumber) {
    return queryOptions({
      queryKey: ["topRated", { pageNumber }],
      queryFn: () => fetchData(pageNumber),
    });
  }

  useEffect(() => {
    queryClient.prefetchQuery(moviesOptions(page + 1));
  }, [page]);

  function nextPage() {
    if (page === data.response.data.page.length) {
      return;
    } else {
      setPage((prev) => prev + 1);
    }
  }

  function prevPage() {
    if (page === 1) {
      return;
    } else {
      setPage((prev) => prev - 1);
    }
  }

  const { data, isLoading } = useQuery(moviesOptions(page));

  return (
    <div className="flex flex-col max-w-7xl mx-auto pt-10 space-y-10 px-4 pb-10 text-white">
      <h1 className="text-2xl font-bold text-center sm:text-start">
        Filmes mais bem avaliados
      </h1>
      {isLoading ? (
        <div className="flex items-center justify-center h-[80%]">
          <AiOutlineLoading3Quarters className="self-center animate-spin text-4xl" />
        </div>
      ) : (
        <>
          <div className="grid ss:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-y-16">
            {data.movies.map((movie) => (
              <Link to={`/details-movie/${movie.id}`} key={movie.id}>
                <div className="flex flex-col items-center space-y-2 cursor-pointer">
                  <img
                    src={`https://image.tmdb.org/t/p/original/${movie.poster_path}`}
                    alt={movie.title}
                    className="w-56 h-80 rounded-md hover:-translate-y-2 transition duration-150 ease"
                  />

                  <p className="text-lg font-bold text-center">{movie.title}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="flex items-center space-x-4 justify-center">
            {page > 2 && (
              <>
                <button
                  className="text-sky-600 font-bold text-lg cursor-pointer bg-zinc-800 border border-zinc-800 hover:border-sky-600 py-1 px-3 rounded-md"
                  onClick={() => setPage(1)}
                >
                  1
                </button>
                <div className="h-10 w-[2px] bg-neutral-800" />
              </>
            )}
            {page !== 1 && (
              <button
                className="text-sky-600 font-bold text-lg cursor-pointer bg-zinc-800 border border-zinc-800 hover:border-sky-600 py-1 px-3 rounded-md"
                onClick={prevPage}
              >
                {page - 1}
              </button>
            )}
            <p className="text-lg font-bold bg-zinc-800 border border-zinc-800 hover:border-sky-600 py-1 px-3 rounded-md">
              {data.response.data.page}
            </p>
            <button
              className="text-sky-600 font-bold text-lg cursor-pointer bg-zinc-800 border border-zinc-800 hover:border-sky-600 py-1 px-3 rounded-md"
              value={data.response.data.page + 1}
              onClick={nextPage}
            >
              {page + 1}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
