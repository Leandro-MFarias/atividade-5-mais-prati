import { ModalSearch } from "../components/modalSearch";
import { Header } from "../components/header";
import { FavoritesMovies } from "../components/favorites";

export function FavoritePage() {
  return (
    <>
      <Header />
      <FavoritesMovies />
      <ModalSearch />
    </>
  )
}