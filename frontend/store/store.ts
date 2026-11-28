import { configureStore } from "@reduxjs/toolkit";
import farmersReducer from "./farmersSlice";

// Uygulamanın merkezi state deposu.
export const store = configureStore({
  reducer: {
    farmers: farmersReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
// RootState: store'daki verinin tipi, selector'larda kullanılır

export type AppDispatch = typeof store.dispatch;
// AppDispatch: action gönderen dispatch fonksiyonunun tipi