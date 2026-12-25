import Hero from "@/components/hero/Hero";
import Perspective from "@/components/perspective/Perspective";
import Work from "@/components/work/Work";
import SlateReveal from "@/components/slate/SlateReveal";
import OrthoIntakeReveal from "@/components/orthointake/OrthoIntakeReveal";
import SectionFocus from "@/components/shared/SectionFocus";

export default function Home() {
  return (
    <main>
      <SectionFocus>
        <Hero />
      </SectionFocus>
      <SectionFocus>
        <Perspective />
      </SectionFocus>
      <SectionFocus>
        <Work />
      </SectionFocus>
      <SectionFocus>
        <OrthoIntakeReveal />
      </SectionFocus>
      <SectionFocus>
        <SlateReveal />
      </SectionFocus>
    </main>
  );
}
