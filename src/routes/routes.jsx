import { createBrowserRouter, RouterProvider } from "react-router";
import { HomePage } from "../pages/HomePage"
import { DetailsPage } from "../pages/DetailsPage"
import { FavoritePage } from "../pages/FavoritePage"

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />
  },
  {
    path: "/details-movie/:id",
    element: <DetailsPage />
  },
  {
    path: "/favorite",
    element: <FavoritePage />
  },
])

export function AppRoutes() {
  return (
    <RouterProvider router={router} />
  )
}