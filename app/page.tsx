import About from "@/components/about/About";
import Approach from "@/components/approach/Approach";
import Hero from "@/components/hero/Hero";
import Work from "@/components/work/Work";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Work />
      <Approach />
      <About />
    </main>
  );
}
