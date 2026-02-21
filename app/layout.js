import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";



export const metadata = {
  title: "Adventure App",
  description: "Travel & Adventure Lading Page",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className='bg-white text-gray-900'
      >
        <Navbar/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}
