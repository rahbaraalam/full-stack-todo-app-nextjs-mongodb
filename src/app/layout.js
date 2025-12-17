import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "../../Components/Navbar";


export const metadata = {
  title:'Todo Next.js App'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
      <Navbar/>

        {children}
      </body>
    </html>
  );
}
