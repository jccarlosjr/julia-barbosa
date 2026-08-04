import dynamic from "next/dynamic";
import Navbar from "@/components/sections/navbar";
import Hero from "@/components/sections/hero";
import Footer from "@/components/sections/footer";

const Metrics = dynamic(() => import("@/components/sections/metrics"));
const About = dynamic(() => import("@/components/sections/about"));
const Specialties = dynamic(() => import("@/components/sections/specialties"));
const Cases = dynamic(() => import("@/components/sections/cases"));
const Testimonials = dynamic(() => import("@/components/sections/testimonials"));
const Process = dynamic(() => import("@/components/sections/process"));
const Photos = dynamic(() => import("@/components/sections/photos"));
const Contact = dynamic(() => import("@/components/sections/contact"));

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <About />
        <Specialties />
        <Process />
        <Photos />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
