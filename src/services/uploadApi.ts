import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import url from "../../url";

export const songApi = createApi({
  reducerPath: "songApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${url}`,
    prepareHeaders: (headers) => {
      const token = localStorage.getItem("token");
      console.log(token);
      if (token) headers.set("Authorization", `Token ${token}`);
      return headers;
    },
  }),
  tagTypes: ["Songs", "Categories", "Types", "Events"],
  endpoints: (builder) => ({
    // Fetch categories
    getSongCategories: builder.query<any, void>({
      query: () => "documents/song_category",
      providesTags: ["Categories"],
    }),

    // Fetch song types (seasons)
    getSongTypes: builder.query<any, void>({
      query: () => "documents/Gettypes/",
      providesTags: ["Types"],
    }),

    // Upload music document
    uploadDocument: builder.mutation<any, FormData>({
      query: (formData) => ({
        url: "/documents/",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["Songs"],
    }),
    uploadEvent: builder.mutation<any, FormData>({
      query: (formData) => ({
        url: "/advertise/",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["Events"],
      transformResponse: (response: any) => response,
    }),
    getEvents: builder.query<any, void>({
      query: () => "/advertise",
      providesTags: ["Events"],
    }),
    uploadTrendingSong: builder.mutation<any, any>({
      query: (formData) => ({
        url: "/advertise/trendings",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["Songs"],
    }),
    getTrendingSongs: builder.query<any, void>({
        query: () => "/advertise/trendings",
      providesTags: ["Songs"],
    }),
  }),
});

export const {
  useGetSongCategoriesQuery,
  useGetSongTypesQuery,
  useGetTrendingSongsQuery,
  useUploadDocumentMutation,
  useUploadEventMutation,
  useUploadTrendingSongMutation,
  useGetEventsQuery,
} = songApi;
