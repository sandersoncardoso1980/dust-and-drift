import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import bodyHtml from "../landing/body.html?raw";
import landingCss from "../landing/landing.css?url";
import { initHero } from "../landing/hero-script";

const title = "Cia de Rodeio Paulo Miranda — 30 Anos de Arena | Entre Rios de Minas, MG";
const description =
  "Cia de Rodeio Paulo Miranda: 30 anos de história, Circuito de Rodeio Paulo Miranda, montaria em touros e cavalos. Temporada 2026 — contrate para a festa da sua cidade.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: "Cia de Rodeio Paulo Miranda — 30 Anos de Arena" },
      { property: "og:description", content: description },
      { name: "color-scheme", content: "dark" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Saira+Condensed:wght@500;600;700;800&family=Archivo:wght@400;500;600;700&display=swap",
      },
      { rel: "stylesheet", href: landingCss },
      { rel: "preload", as: "image", href: "/hero-frames/frame-001.webp" },
    ],
  }),
  component: Index,
});

function Index() {
  useEffect(() => {
    initHero();
  }, []);
  return <div dangerouslySetInnerHTML={{ __html: bodyHtml }} />;
}
