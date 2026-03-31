import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ['400', '600'],
  display: "swap"
});


export const metadata = {
  title: "Travel guide website",
  description: "best travel guidence",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
    >
      <body className="flex flex-col min-h-screen bg-black">
        <Navbar />
        <main className="flex-1 flex justify-center items-center">
          {children}
        </main>
      </body>
    </html>
  );
}
