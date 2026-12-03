import localFont from "next/font/local";
import "./globals.css";

const poppins = localFont({
  src: "./fonts/poppins-regular.woff2",
  variable: "--font-poppins",
  weight: "400",
  style: "normal",
  display: "swap",
});

export const metadata = {
  title: "Ocean Prana | Freediving Courses in Amed, Bali",
  description:
    "AIDA-certified freediving courses, accommodation, yoga and poolside dining at Ocean Prana in Jemeluk Bay, Amed, Bali.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#063b66",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>{children}</body>
    </html>
  );
}
