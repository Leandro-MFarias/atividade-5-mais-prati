import { FaHeart } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";
import { Link } from "react-router";
import { useModal } from "../context/useModalContext";

export function Header() {
  const { setIsModalOpen } = useModal();

  return (
    <header className="bg-black px-2 sm:px-10 py-6 text-white">
      <div className="flex items-center justify-between sm:max-w-4/5 sm:mx-auto">
        <Link to={"/"}>
          <h1 className="text-xl font-bold">MyMovieList</h1>
        </Link>

        <div className="flex items-center space-x-3 ss:space-x-6">
          <div
            className="flex items-center space-x-1 ss:space-x-2 ss:text-lg font-bold cursor-pointer hover:scale-105 transition duration-150 ease-in"
            onClick={() => setIsModalOpen(true)}
          >
            <FaSearch className="" />
            <p>Pesquisar</p>
          </div>

          <Link to={"/favorite"}>
            <div className="flex items-center space-x-1 ss:space-x-2 group cursor-pointer">
              <FaHeart className="group-hover:text-red-500 transition duration-150 ease-in" />
              <p className="ss:text-lg font-bold group-hover:text-red-500 transition duration-150 ease-in ">
                Favoritos
              </p>
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
}
