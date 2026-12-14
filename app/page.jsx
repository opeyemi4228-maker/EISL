import Hero from "@/components/home/Hero";
import Pillars from "@/components/home/Pillars";
import Ecosystem from "@/components/home/Ecosystem";
import InstituteAtWork from "@/components/home/InstituteAtWork";
import Testimonials from "@/components/home/Testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Pillars />
      <Ecosystem />
      <InstituteAtWork />
      <Testimonials />
    </>
  );
}
