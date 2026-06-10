import { Container } from "../Components/Container";
import { Navbar } from "../Components/Navbar";
import { Hero } from "../Components/Hero";
import { AboutUs } from "../Components/AboutUs";
import { Testimonial } from "../Components/Testimonial";
import { HowWeWork } from "../Components/HowWeWork";
import { Services } from "../Components/Services";
import { AddOns } from "../Components/AddOns";
import { Gallery } from "../Components/Gallery";
import { Reviews } from "../Components/Reviews";
import { FAQ } from "../Components/FAQ";
import { Contact } from "../Components/Contact";
import { Footer } from "../Components/Footer";

export default function Home() {
  return (
    <div
      className="flex flex-col items-center min-h-screen relative bg-white"
    >
      <div className="max-w-7xl mx-auto absolute inset-0 h-full w-full pointer-events-none">
        {/* <div className="absolute inset-y-0 left-0 h-full w-px bg-gradient-to-b from-neutral-300/50 via-neutral-100 to-transparent pointer-events-none z-0" /> 
        <div className="absolute inset-y-0 right-0 h-full w-px bg-gradient-to-b from-neutral-300/50 via-neutral-100 to-transparent" />  */}
      </div>
      <Container className="mx-auto relative z-10 w-full">
        <Navbar />
        <Hero />
        <AboutUs />
        <Testimonial />
        <HowWeWork />
        <Services />
        <AddOns />
        <Gallery />
        <Reviews />
        <FAQ />
        <Contact />
        <Footer />
      </Container>
    </div>
  );
}