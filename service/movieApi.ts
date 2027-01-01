import { URL_API } from './api';
import type { Genre, GenreResponse, Movie, MovieResponse } from '@/types/Movie';

export async function getMovie(): Promise<Movie[]> {
  const token = process.env.TMDB_ACCESS_TOKEN;
  if (!token) {
    throw new Error('Отсутствует API-токен');
  }
  const response = await fetch(`${URL_API}/search/movie?query=return`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/json',
    },
  });
  if (!response.ok) {
    if (response.status === 401) {
      throw new Error('Не корректный API-токен');
    }
    if (response.status === 403) {
      throw new Error('Доступ запрещён');
    }
    if (response.status === 429) {
      throw new Error('Слишком много запросов');
    }
    throw new Error(`Ошибка получения фильмов: ${response.status}`);
  }

  const data: MovieResponse = await response.json();
  return data.results;
}

export async function getGenre(): Promise<Genre[]> {
  const token = process.env.TMDB_ACCESS_TOKEN;
  if (!token) {
    throw new Error('Отсутствует API-токен');
  }

  const response = await fetch(`${URL_API}/genre/movie/list`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/json',
    },
  });

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error('Не корректный API-токен');
    }
    if (response.status === 403) {
      throw new Error('Доступ запрещён');
    }
    if (response.status === 429) {
      throw new Error('Слишком много запросов');
    }
    throw new Error(`Ошибка получения жанров: ${response.status}`);
  }

  const data: GenreResponse = await response.json();
  return data.genres;
}
