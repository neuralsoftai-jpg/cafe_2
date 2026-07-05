import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import WhyUs from "@/components/sections/WhyUs";
import Menu from "@/components/sections/Menu";
import OurStory from "@/components/sections/OurStory";
import Experience from "@/components/sections/Experience";
import Testimonials from "@/components/sections/Testimonials";
import Gallery from "@/components/sections/Gallery";
import Reservation from "@/components/sections/Reservation";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <WhyUs />
        <Menu />
        <OurStory />
        <Experience />
        <Testimonials />
        <Gallery />
        <Reservation />
      </main>
      <Footer />
    </>
  );
}
