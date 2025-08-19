import { FaSearch } from "react-icons/fa";
import { useModal } from "../context/useModalContext";
import { useQuery } from "@tanstack/react-query";
import { searchData } from "../services/api";
import { Link } from "react-router";
import { useState } from "react";

import { AiOutlineLoading3Quarters } from "react-icons/ai";

export function ModalSearch() {
  const { isModalOpen, setIsModalOpen } = useModal();
  const [search, setSearch] = useState("");

  const { data, isLoading } = useQuery({
    queryKey: ["searchMovie", search],
    queryFn: () => searchData(search),
    enabled: !!search && search.trim().length > 0,
  });

  return (
    <>
      {isModalOpen && (
        <div
          className="fixed w-full h-screen flex flex-col bg-black/60 inset-0 pt-28"
          onClick={() => setIsModalOpen(false)}
        >
          {/* MODAL */}
          <div
            className="z-10 relative flex flex-col bg-zinc-800 xl:w-full w-[98%] max-w-7xl mx-auto min-h-36 rounded-md justify-center px-6 py-6 space-y-2"
            onClick={(e) => e.stopPropagation()}
          >
            <input
              type="search"
              value={search}
              placeholder="Busca"
              className="w-full bg-zinc-600 px-6 py-6 rounded-md pl-14 text-xl font-bold border-none focus:outline-2 focus:outline-white"
              onChange={(e) => setSearch(e.target.value)}
            />
            <FaSearch className="text-2xl absolute left-10 top-14" />

            <div className="overflow-y-auto flex flex-col gap-y-4 pl-2">
              {isLoading ? (
                <div className="flex items-center justify-center py-4">
                  <AiOutlineLoading3Quarters className="animate-spin text-4xl" />
                </div>
              ) : (
                data &&
                data.map((movie) => (
                  <Link to={`/details-movie/${movie.id}`} key={movie.id}>
                    <div
                      className="flex space-x-1 group cursor-pointer hover:bg-zinc-600/60 transition duration-150 ease-in rounded-md px-4 py-1"
                      onClick={() => setIsModalOpen(false)}
                    >
                      <img
                        src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
                        alt={movie.title}
                        className="w-20 h-28 object-contain rounded-xl"
                      />
                      <p className="self-end text-lg font-bold text-zinc-300 group-hover:text-white transition duration-150 ease">
                        {movie.title}
                      </p>
                    </div>
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
