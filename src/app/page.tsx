import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { PaperWipe } from "@/components/paper-wipe";
import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";
import { Contact } from "@/components/sections/contact";
import { T } from "@/components/i18n/t";
import { ui } from "@/i18n/ui";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <About />
        <Skills />
        {/* Navy → light paper panel */}
        <PaperWipe title={<T v={ui.letsTalk} />}>
          <Contact />
          <Footer />
        </PaperWipe>
      </main>
    </>
  );
}
