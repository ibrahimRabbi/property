import type { Metadata } from "next";
 import "./globals.css";
 import { Outfit, Poppins } from 'next/font/google'
import Wrapper from "@/lib/Wrapper";
import { Toaster } from "react-hot-toast";

const outfit = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});
 

export const metadata: Metadata = {
  title: "Carim",
  description: "Global agent poperty managment vila",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
   <Wrapper>
     <html data-theme="cupcake" lang="en">
      <link rel="icon" href="/logo.svg" />
      <body
        className={`${outfit.className} antialiased`}
      >
        {children}
        <Toaster />
      </body>
    </html>
   </Wrapper>
  );
}
