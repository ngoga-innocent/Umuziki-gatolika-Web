import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { api } from "./services/api"; // we'll create this next
import { authApi } from "./services/AuthApi";
import authReducer from "./services/Slices/AuthSlice";
import { songApi } from "./services/uploadApi";
import { audioApi } from "./services/requestAudioApi";
export const store = configureStore({
  reducer: {
    [api.reducerPath]: api.reducer,
    [authApi.reducerPath]: authApi.reducer,
    [songApi.reducerPath]: songApi.reducer,
    [audioApi.reducerPath]: audioApi.reducer,
    auth: authReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware, authApi.middleware, songApi.middleware, audioApi.middleware),
});

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
