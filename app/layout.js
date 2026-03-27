import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata = {
  title: "Metpally Akshaya | AIML Developer & Web Engineer",
  description:
    "Personal portfolio of Metpally Akshaya — an AIML student who loves solving problems and creating impactful web applications.",
  keywords: [
    "Metpally Akshaya",
    "AIML",
    "Web Developer",
    "Portfolio",
    "Machine Learning",
    "JavaScript",
    "Python",
    "React",
    "Next.js",
  ],
  authors: [{ name: "Metpally Akshaya" }],
  openGraph: {
    title: "Metpally Akshaya | AIML Developer & Web Engineer",
    description:
      "Curious mind exploring AI & building web solutions that matter.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
