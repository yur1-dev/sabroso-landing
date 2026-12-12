import AppCta from "@/components/AppCta";
import Contact from "@/components/Contact";
import Events from "@/components/Events";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import KtvSection from "@/components/KtvSection";
import Marquee from "@/components/Marquee";
import Nav from "@/components/Nav";
import Preloader from "@/components/Preloader";
import Signatures from "@/components/Signatures";
import SmoothScroll from "@/components/SmoothScroll";
import Story from "@/components/Story";
import Venues from "@/components/Venues";

export default function Home() {
  return (
    <main>
      <SmoothScroll /><Preloader /><Nav />
      <Hero /><Marquee /><Story /><Venues /><Signatures /><KtvSection /><AppCta /><Events /><Gallery /><Contact />
    </main>
  );
}
