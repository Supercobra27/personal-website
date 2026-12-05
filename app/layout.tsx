import type { Metadata } from "next";
import { Lato } from "next/font/google";
import { getHome } from "@/lib/content";
import { ThemeToggle } from "./theme-toggle";
import "./globals.css";

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-lato",
});

export async function generateMetadata(): Promise<Metadata> {
  const home = getHome();
  return {
    title: {
      default: home.name,
      template: `%s — ${home.name}`,
    },
    description: `Personal site of ${home.name}.`,
  };
}

// Applies saved theme (or system preference) before first paint
const themeScript = `try{var t=localStorage.theme||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.classList.toggle("dark",t==="dark")}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${lato.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-body">
        <ThemeToggle />
        {children}
      </body>
    </html>
  );
}
