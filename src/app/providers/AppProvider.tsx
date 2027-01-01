import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import { RouterProvider } from "react-router";
import { queryClient } from "../../lib/tanstack/queryClient";
import AppRouter from "../routes/Router";
import ThemeProvider from "./Theme/ThemeProvider";
import AuthProvider from "./auth/AuthProvider";

function AppProvider() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={AppRouter}></RouterProvider>
          <Toaster
            toastOptions={{
              style: {
                background: "var(--toast-bg)",
                color: "var(--toast-text)",
                border: "1px solid var(--toast-border)",
                boxShadow: "var(--toast-shadow)",
              },
              success: {
                iconTheme: {
                  primary: "var(--toast-success)",
                  secondary: "var(--toast-icon-contrast)",
                },
              },
              error: {
                iconTheme: {
                  primary: "var(--toast-error)",
                  secondary: "var(--toast-icon-contrast)",
                },
              },
              loading: {
                iconTheme: {
                  primary: "var(--toast-loading)",
                  secondary: "var(--toast-border)",
                },
              },
            }}
          />
        </QueryClientProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default AppProvider;
