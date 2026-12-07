import { Header } from "@/components/header";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { ProCallout } from "@/components/sections/pro-callout";
import { Work } from "@/components/sections/work";

// Section order: reorder or remove sections here. If you remove one, also
// remove its entry from `nav` in src/content/site.ts.
export default function Home() {
  return (
    <div id="top">
      <Header />
      <main id="main" tabIndex={-1} className="shell outline-none">
        <Hero />
        <About />
        <Work />
        <Contact />
        <ProCallout />
      </main>
      <div className="shell">
        <Footer />
      </div>
    </div>
  );
}
