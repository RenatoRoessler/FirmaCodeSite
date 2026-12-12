import { About } from "@/components/About";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Process } from "@/components/Process";
import { Product } from "@/components/Product";
import { ScrollEffects } from "@/components/ScrollEffects";
import { Services } from "@/components/Services";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Product />
        <Process />
        <About />
      </main>
      <Footer />
      <WhatsAppButton />
      <ScrollEffects />
    </>
  );
}
