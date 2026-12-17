import "./globals.css";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import { Toaster } from "@/components/ui/toast";

export const metadata = {
  title: "Bondhon Dhaka",
  description: "Community Driven Social Service Platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Navbar />

        {children}

        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
