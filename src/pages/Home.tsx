import { Hero } from "../components/Hero";
import { usePageMeta } from "../lib/meta";
import { SITE } from "../lib/site";

export default function Home() {
  usePageMeta({
    title: "LuvUphysics Simulations: Visualise. Interact. Understand. Excel.",
    description: "Interactive Physics simulations for JEE, NEET, CBSE and undergraduate learners. Visualise concepts, change variables and connect equations to physical phenomena.",
    path: "/",
    jsonLd: { "@context": "https://schema.org", "@type": "WebSite", name: SITE.title, url: SITE.url, description: SITE.tagline },
  });

  return <Hero />;
}
