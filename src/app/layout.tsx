import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Product list ",
  description: "blabla",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50">
        <nav className="bg-white shadow-sm">
          <div className="container mx-auto px-4 py-4">
            <h1 className="text-2xl font-bold text-gray-900">Test Task</h1>
          </div>
        </nav>
        <main>{children}</main>
        <footer className="bg-white border-t mt-12"></footer>
      </body>
    </html>
  );
}
