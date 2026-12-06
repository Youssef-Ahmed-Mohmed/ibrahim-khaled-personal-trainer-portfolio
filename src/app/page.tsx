import BackgroundCanvas from "@/components/BackgroundCanvas";
import ScrollFX from "@/components/ScrollFX";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Strip from "@/components/Strip";
import Services from "@/components/Services";
import Transformations from "@/components/Transformations";
import About from "@/components/About";
import Certificates from "@/components/Certificates";
import Packages from "@/components/Packages";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <div className="intro" aria-hidden="true"><span className="mark"><b>IK</b><i>COACHING</i></span></div>
      <BackgroundCanvas />
      <ScrollFX />
      <Navbar />
      <Hero />
      <Marquee />
      <Strip />
      <About />
      <Services />
      <Certificates />
      <Transformations />
      <Packages />
      <Contact />
      <Footer />
    </>
  );
}
