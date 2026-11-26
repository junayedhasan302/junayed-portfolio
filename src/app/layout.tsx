import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Md. Junayed Hasan | Junior Full-Stack Web Developer",
  description:
    "Portfolio of Md. Junayed Hasan, Junior Full-Stack Web Developer and CSE undergraduate at BUBT, building responsive web applications with TypeScript, React.js, Next.js, Node.js, and MongoDB.",
  keywords: [
    "Md. Junayed Hasan",
    "Junayed Hasan",
    "Junior Full-Stack Web Developer",
    "Full-Stack Developer",
    "Next.js",
    "React.js",
    "TypeScript",
    "MongoDB",
    "BUBT",
  ],
  authors: [{ name: "Md. Junayed Hasan" }],
  openGraph: {
    title: "Md. Junayed Hasan | Junior Full-Stack Web Developer",
    description:
      "Portfolio of Md. Junayed Hasan, Junior Full-Stack Web Developer and CSE undergraduate at BUBT, building responsive web applications with TypeScript, React.js, Next.js, Node.js, and MongoDB.",
    type: "website",
    locale: "en_US",
  },
};

const themeScript = `
  (function () {
    try {
      var savedTheme = localStorage.getItem("portfolio-theme");
      var theme = savedTheme === "light" ? "light" : "dark";
      document.documentElement.dataset.theme = theme;
    } catch (error) {
      document.documentElement.dataset.theme = "dark";
    }
  })();
`;

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
      data-theme="dark"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>

      <body className="flex min-h-full flex-col font-sans">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
