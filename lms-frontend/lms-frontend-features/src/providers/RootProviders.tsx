"use client";

import { Provider as ReduxProvider } from "react-redux";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import { persistor, store } from "@/store/store";
import ToasterProvider from "@/components/ToasterProvider";
import { PersistGate } from "redux-persist/integration/react";

const queryClient = new QueryClient();

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ReduxProvider store={store}>
      <PersistGate loading={null} persistor={persistor}>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <CartProvider>
            <ToasterProvider />
            {children}
          </CartProvider>
        </AuthProvider>
      </QueryClientProvider>
      </PersistGate>
    </ReduxProvider>
  );
}

export default Providers;
