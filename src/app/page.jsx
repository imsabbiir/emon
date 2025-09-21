import Home from "@/components/home/Home";
import About from "@/components/about/About";
import Contact from "@/components/contact/Contact";
import Education from "@/components/education/Education";
import Pricing from "@/components/pricing/Pricing";
import Projects from "@/components/projects/Projects";
import Services from "@/components/services/Services";
import Testimonial from "@/components/testimonial/Testimonial";
import Skills from "@/components/skills/Skills";

export default function Page() {
  return (
    <div className="bg-[#081b29]">
      <Home />
      <About />
      <Education />
      <Services />
      <Skills />
      <Projects />
      <Pricing />
      <Testimonial />
      <Contact />
    </div>
  );
}
