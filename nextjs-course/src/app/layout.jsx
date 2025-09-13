import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Curso Next.js",
  description: "Este es un curso de Next.js",
  keywords: ['next.js', 'curso', 'react'],
  locale: 'en_US'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <nav>
          <ul className="flex gap-2 justify-center bg-black text-white">
            <li className="hover:bg-slate-500 rounded-md">
              <Link href="/">Home</Link>
            </li>
            <li className="hover:bg-slate-500 rounded-md">
              <Link href="/add">Add</Link>
            </li>
            <li className="hover:bg-slate-500 rounded-md">
              <Link href="/posts">Posts</Link>
            </li>
            <li className="hover:bg-slate-500 rounded-md">
              <Link href="/articles">Articles</Link>
            </li>
          </ul>
        </nav>

        {children}
      </body>
    </html>
  );
}
