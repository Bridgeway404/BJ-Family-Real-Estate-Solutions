import Header from "./components/Header";
import Hero from "./components/Hero";
import TrustSection from "./components/TrustSection";
import HowWeHelpSection from "./components/HowWeHelpSection";
import ProjectsSection from "./components/ProjectsSection";
import ProcessSection from "./components/ProcessSection";
import ReassuranceSection from "./components/ReassuranceSection";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustSection />
        <HowWeHelpSection />
        <ProjectsSection />
        <ProcessSection />
        <ReassuranceSection />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
