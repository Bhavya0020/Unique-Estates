import { ScrollReveals } from "@/components/scroll-reveals";
import "./globals.css";
import "./design.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/mark.svg" />
        {/* Prepare scroll reveals before first paint, with a fallback if hydration fails. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
          if (window.IntersectionObserver && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
            const root = document.documentElement;
            root.classList.add('js');
            window.revealFallback = setTimeout(() => root.classList.remove('js'), 6000);
          }
        `,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@300;400;500&display=swap"
        />
      </head>
      <body>
        <div className="dc">
          <Header />
          <main>{children}</main>
          <Footer />
          <ScrollReveals />
        </div>
      </body>
    </html>
  );
}
