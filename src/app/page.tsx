import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Trust } from "@/components/Trust";
import { Experience } from "@/components/Experience";
import { Reviews } from "@/components/Reviews";
import { Visit } from "@/components/Visit";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export default function Home() {
  return (
    <>
      <header className="bg-greige">
        <Navbar />
      </header>
      <main>
        <Hero />
        <Services />
        <Trust />
        <Experience />
        <Reviews />
        <Visit />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
