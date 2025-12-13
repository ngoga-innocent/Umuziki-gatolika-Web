// src/features/audio/audioApi.ts
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import url from "../../url";
import type { VoiceRequest } from "../Pages/types/voice";

export const audioApi = createApi({
    reducerPath: "audioApi",
    baseQuery: fetchBaseQuery({
        baseUrl: `${url}/documents`,
        prepareHeaders: (headers) => {
            const token = localStorage.getItem("token");
            if (token) headers.set("Authorization", `Token ${token}`);
            return headers;
        },
    }),

    endpoints: (builder) => ({
        requestAudio: builder.mutation({
            query: (formData) => ({
                url: "/voice-request/",
                method: "POST",
                body: formData, // must be FormData
            }),
        }),

        getMyAudioRequests: builder.query<VoiceRequest[], void>({
            query: () => "/voice-request/me/",
        }),

        getStaffRequests: builder.query<VoiceRequest[], void>({
            query: () => "/staff/voice-requests/",
        }),
        updateStaffRequest: builder.mutation<VoiceRequest, { id: number; data: FormData }>({
            query: ({ id, data }) => ({
                url: `/staff/voice-requests/${id}/`,
                method: "PATCH",
                body: data,
            }),

        }),
        getWallet: builder.query<any, void>({
            query: () => `/staff/wallet/`,
        }),
        getWalletHistory: builder.query<any[], void>({
            query: () => `/staff/wallet/history/`,
        }),
        getNotification: builder.query<any[], void>({
            query: () => "/staff/notifications/"
        }),
        readNotification: builder.mutation<any, { id: number }>({
            query: ({ id }) => ({
                url: `/staff/notifications/${id}/`,
                method: "POST",
            }),
        })

    }),
});

export const {
    useRequestAudioMutation,
    useGetMyAudioRequestsQuery,
    useUpdateStaffRequestMutation,
    useGetStaffRequestsQuery,
    useGetWalletQuery, useGetWalletHistoryQuery, useGetNotificationQuery, useReadNotificationMutation
} = audioApi;
