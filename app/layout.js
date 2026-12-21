import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import Navbar from "@/app/componets/Navbar";

export const metadata = {
  title: "ProductHub - Product Management",
  description: "Next.js Product Management Application",
};

 function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />

        {children}

      </body>
    </html>
  );
}
export default RootLayout
