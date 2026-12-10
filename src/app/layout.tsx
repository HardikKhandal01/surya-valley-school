import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://surya-valley-school.vercel.app"),
  title: "Surya Valley Sr. Sec. Public School | Vaishali Nagar, Jaipur",
  description:
    "Official website of Surya Valley Sr. Sec. Public School, Jaipur (CBSE Affiliated). Explore Admissions 2026–27, Class-wise Fee Catalogue, LKG–12th Syllabus, Examination Center & Student Portal.",
  openGraph: {
    title: "Surya Valley Sr. Sec. Public School | Jaipur",
    description:
      "Admissions Open 2026–27 (LKG to Class 12) • CBSE Affiliated • Smart Campus, Syllabus, Exam Center & Student Portal.",
    url: "https://surya-valley-school.vercel.app",
    siteName: "Surya Valley Sr. Sec. Public School",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Surya Valley Sr. Sec. Public School | Jaipur",
    description:
      "Admissions Open 2026–27 • CBSE Affiliated • Vaishali Nagar, Jaipur.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}