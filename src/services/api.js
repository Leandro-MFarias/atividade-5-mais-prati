import axios from "axios";

const API_KEY = "16a0e103ded9a57b467984107a8dff79";

export async function fetchData(page) {
  const url = `https://api.themoviedb.org/3/movie/top_rated?language=pt-BR&page=${page}&api_key=${API_KEY}`;
  const response = await axios.get(url);
  const data = response.data.results;
  const movies = data.slice(0, 15);

  return { movies, response };
}

export async function searchData(query) {
  const url = `https://api.themoviedb.org/3/search/movie?query=${query}&language=pt-BR&api_key=${API_KEY}`
  const response = await axios.get(url);
  const movies = response.data.results

  return movies
}

export async function detailsMovie(movieId) {
  const url = `https://api.themoviedb.org/3/movie/${movieId}?language=pt-BR&api_key=${API_KEY}&append_to_response=credits`
  const response = await axios.get(url)
  const movie = response.data

  return movie
}