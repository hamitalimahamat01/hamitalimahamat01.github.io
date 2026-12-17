import "./globals.css";
import {
  Instrument_Serif,
  Hanken_Grotesk,
  JetBrains_Mono,
  Amiri,
  IBM_Plex_Sans_Arabic,
} from "next/font/google";
import { profile, tr } from "@/data/content";
import { LanguageProvider } from "@/components/LanguageProvider";

const display = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--font-display", display: "swap" });
const body = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });
// Polices arabes : chargées seulement quand du texte arabe est affiché
const displayAr = Amiri({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-display-ar", display: "swap", preload: false });
const bodyAr = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "500", "600"], variable: "--font-body-ar", display: "swap", preload: false });

export const metadata = {
  title: `${profile.name} - ${tr(profile.role, "fr")}`,
  description: tr(profile.tagline, "fr"),
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#090f1f",
};

// Thème sombre par défaut ; applique le choix mémorisé avant l'affichage (pas de flash)
const themeScript = `try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="fr"
      dir="ltr"
      data-theme="dark"
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} ${mono.variable} ${displayAr.variable} ${bodyAr.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
