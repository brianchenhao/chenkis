import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Install from "@/components/Install";
import Playground from "@/components/Playground";
import HowItWorks from "@/components/HowItWorks";
import Waitlist from "@/components/Waitlist";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="relative">
        <Hero />
        <Features />
        <Install />
        <Playground />
        <HowItWorks />
        <Waitlist />
      </main>
      <Footer />
    </>
  );
}
