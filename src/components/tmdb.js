const API_KEY = process.env.EXPO_PUBLIC_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

export async function searchMovies(term) {
  const res = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(term)}`
  );
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  const data = await res.json();
  return data.results;
}