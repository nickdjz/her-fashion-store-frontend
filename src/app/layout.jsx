import { ClerkProvider } from "@clerk/nextjs";
import Providers from "./providers.jsx";
import "./globals.css";

export const metadata = {
  title: "Her's | Premium Fashion Store",
  description:
    "Her's Fashion Store — elegant, modern women's fashion. Jeans, dresses, skirts, pants and t-shirts.",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <head>
          {/* Google Font: Poppins */}
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
          <link
            href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap"
            rel="stylesheet"
          />
          {/* Font Awesome icons for cart, search, account, social icons */}
          <link
            rel="stylesheet"
            href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
          />
        </head>
        <body>
          <Providers>{children}</Providers>
        </body>
      </html>
    </ClerkProvider>
  );
}
