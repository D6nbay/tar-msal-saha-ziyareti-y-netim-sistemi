"use client";

import { Provider } from "react-redux";
import type { ReactNode } from "react";
import { store } from "./store";

// Store'u tüm uygulamaya verir.
export default function StoreProvider({ children }: { children: ReactNode }) {
  return <Provider store={store}>{children}</Provider>;
  // Provider'ın içindeki her bileşen storea erişebilir
}