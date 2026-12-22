import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Showcase from "@/components/Showcase";
import Products from "@/components/Products";
import Colors from "@/components/Colors";
import Gallery from "@/components/Gallery";
import HowItWorks from "@/components/HowItWorks";
import Timeline from "@/components/Timeline";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Showcase />
        <Products />
        <Colors />
        <Gallery />
        <HowItWorks />
        <Timeline />
      </main>
      <Footer />
    </>
  );
}
