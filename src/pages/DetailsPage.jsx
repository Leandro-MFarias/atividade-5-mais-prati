import { Details } from "../components/details";
import { Header } from "../components/header";
import { ModalSearch } from "../components/modalSearch";
import { FavoriteProviter } from "../context/useFavorite";

export function DetailsPage() {
  return (
    <>
      <Header />
      <Details />
      <ModalSearch />
    </>
  )
}