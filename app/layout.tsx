'use client';

import "./globals.css";
import NavBar from "./components/NavBar";
import { ThemeProvider } from "./components/ThemeContext";
import { AuthProvider } from "./components/AuthContext";

export const metadata = { title: "Biblioteca" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-br">
      <body className="min-h-screen">
        <ThemeProvider>
          <AuthProvider>
            <ThemeWrapper>
              <NavBar />
              <main className="pt-24 px-6 max-w-7xl mx-auto">{children}</main>
            </ThemeWrapper>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

import { useTheme } from "./components/ThemeContext";

function ThemeWrapper({ children }: { children: React.ReactNode }) {
  const { dark } = useTheme();
  return <div className={dark ? "dark" : ""}>{children}</div>;
}