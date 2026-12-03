import { createFileRoute } from "@tanstack/react-router";
import { enderecoCanonico } from "@/lib/site";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Specialties } from "@/components/site/Specialties";
import { Team } from "@/components/site/Team";
import { ComoChegar } from "@/components/site/ComoChegar";
import { dadosEstruturadosDaClinica } from "@/lib/dados-estruturados";
import { SiteFooter } from "@/components/site/SiteFooter";

export const Route = createFileRoute("/")({
  head: () => ({
    links: enderecoCanonico("/").links,
    meta: [
      ...enderecoCanonico("/").meta,
      { title: "Clínica Gattini" },
      {
        name: "description",
        content:
          "Há mais de 20 anos, a Clínica Gattini une ciência e acolhimento em psicologia e desenvolvimento humano para crianças, adolescentes, adultos e famílias.",
      },
      {
        property: "og:title",
        content: "Clínica Gattini — Psicologia . Neuropsicologia . Desenvolvimento Humano",
      },
      {
        property: "og:description",
        content:
          "Ciência para compreender. Humanidade para acolher. Excelência para permanecer. Clínica fundada pelo Dr. Carlos Gattini.",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: dadosEstruturadosDaClinica,
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Specialties />
        <Team />
        <ComoChegar />
      </main>
      <SiteFooter />
    </div>
  );
}
