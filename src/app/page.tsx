import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LogoMarquee from "@/components/LogoMarquee";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Results from "@/components/Results";
import FeaturedProject from "@/components/FeaturedProject";
import RecentlyShipped from "@/components/RecentlyShipped";
import Expertise from "@/components/Expertise";
import Faq from "@/components/Faq";
import Cta from "@/components/Cta";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <LogoMarquee />
      <Services />
      <Process />
      <Results />
      <FeaturedProject />
      <RecentlyShipped />
      <Expertise />
      <Faq />
      <Cta />
      <Footer />
      <ScrollReveal />
    </>
  );
}

