import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import url from '../../url';

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({
    baseUrl: `${url}/account/`,
    // prepareHeaders: (headers) => {
    //   const token = localStorage.getItem('token');
    //   if (token) headers.set('Authorization', `Token ${token}`);
    //   return headers;
    // },
  }),
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (credentials: { username: string; password: string }) => ({
        url: 'Login', // adjust to your Django endpoint
        method: 'POST',
        body: credentials,
      }),
    }),
    register: builder.mutation({
      query: (credentials: any) => ({
        url: 'Register', // adjust to your Django endpoint
        method: 'POST',
        body: credentials,
      }),
    }),

    getProfile: builder.query({
      query: () => 'auth/user/',
    }),
  }),
});

export const { useLoginMutation, useRegisterMutation, useGetProfileQuery } = authApi;
