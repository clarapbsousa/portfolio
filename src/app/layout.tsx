import type { Metadata } from "next";
import "./global.css";
import I18nProvider from "@/components/providers/I18nProvider";

export const metadata: Metadata = {
  title: "Clara Sousa",
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
  },
};

// Runs before first paint: a saved choice wins, otherwise follow the device setting.
// Keep the storage key in sync with ThemeToggle.
const themeScript = `try{var t=localStorage.getItem("portfolio-theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased">
        <I18nProvider>
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}
