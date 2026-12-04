import type { Metadata } from "next";
import "./globals.css";
import "./pages.css";
import "./motion.css";
import Motion from "@/components/Motion";
import { withBase } from "@/lib/base";

export const metadata: Metadata = {
  metadataBase: new URL("https://mountainhub.africa"),
  title: "Mountain Hub | Building Cameroon’s digital economy",
  description:
    "Mountain Hub builds the companies, the skills and the market of Cameroon's digital economy, in all ten regions.",
  icons: { icon: withBase("/images/mh-favicon.png") },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;700;800&display=swap"
        />
      </head>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <main id="main">{children}</main>
        <Motion />
      </body>
    </html>
  );
}
