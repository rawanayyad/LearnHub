import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "./components/StoreContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  title: { default: "LearnHub", template: "%s | LearnHub" },
  description: "Online courses in web development, design, business, data science, photography and AI.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="flex min-h-screen flex-col bg-gray-50 text-gray-950 antialiased">
        <StoreProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
