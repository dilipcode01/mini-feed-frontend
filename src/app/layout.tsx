import type { Metadata } from "next";
import { Providers } from "@/components/layout";
import StyledComponentsRegistry from "@/lib/registry"; 
import "./globals.css"; 

export const metadata: Metadata = {
  title: "Mini Feed - Share Your Thoughts",
  description:
    "A modern social feed application where you can share thoughts, like posts, and engage with the community.",
  keywords: ["social", "feed", "community", "posts", "sharing"],
  authors: [{ name: "Mini Feed Team" }],
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.0/css/all.min.css"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@200..800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <StyledComponentsRegistry>
          <Providers>{children}</Providers>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
