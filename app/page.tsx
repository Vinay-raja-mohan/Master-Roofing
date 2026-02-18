import Navbar from "@/components/Navbar";
import HeroCarousel from "@/components/HeroCarousel";
import ClientMarquee from "@/components/ClientMarquee";
import AboutSection from "@/components/AboutSection";
import StatsCounter from "@/components/StatsCounter";
import ProductCards from "@/components/ProductCards";
import Testimonials from "@/components/Testimonials";
import FAQAccordion from "@/components/FAQAccordion";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import WhatsAppWidget from "@/components/WhatsAppWidget";

export default function Home() {
  return (
    <main className="min-h-screen relative">
      <Navbar />
      <HeroCarousel />
      <ClientMarquee />
      <AboutSection />
      <StatsCounter />
      <ProductCards />
      <Testimonials />
      <FAQAccordion />
      <ContactForm />
      <Footer />
      <WhatsAppWidget />
    </main>
  );
}
