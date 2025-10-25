import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import url from "../../url";
export interface songDetails {
  id: string;
  title: string;
  name: string;
  artist: string;
  category: string;
  cover_image: string;
  audio_url: string;
}
export interface Song {
  songs: songDetails[];
  current_page: number;
  next: number | null;
  is_month_over: boolean;
}
export interface SongSingleCategory {
  id: string;
  name: string;
}
export interface SongCategory {
  id: string;
  categories: SongSingleCategory[];
  song_count: number;
}

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: `${url}/documents`,
  }),
  endpoints: (builder) => ({
    getSongsCategory: builder.query<SongCategory, void>({
      query: () => "/song_category",
    }),
    getSongCategoryById: builder.query<Song, { id: string; page?: number }>({
      query: ({ id, page = 1 }) =>
        `/song_category?category_id=${id}&page=${page}`,
    }),
    getSearchSongs: builder.query<Song, { query: string; page?: number }>({
      query:({query})=>`/search_song?q=${query}`
    })
  }),
});

export const { useGetSongsCategoryQuery, useGetSongCategoryByIdQuery, useGetSearchSongsQuery } = api;
