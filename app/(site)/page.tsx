import { Hero } from "@/components/hero";
import { Statement } from "@/components/statement";
import { Marquee } from "@/components/marquee";
import { Facilities } from "@/components/facilities";
import { Approach } from "@/components/approach";
import { Quote } from "@/components/quote";

/*
  The Tanglewood Equestrian landing page. Sections run in the order set out in
  docs/PROJECT.md; the nav, scroll progress bar and the closing visit/footer
  come from the layout. Two signature moments carry the page: the hero and the
  facilities reveal. Everything else stays quiet so they land.
*/
export default function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <Marquee />
      <Facilities />
      <Approach />
      <Quote />
    </>
  );
}
