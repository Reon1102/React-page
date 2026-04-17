import { LangProvider } from "./i18n/LangContext";
import Particles from "./components/Particles";
import CursorTrail from "./components/CursorTrail";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import StrengthsSection from "./components/StrengthsSection";
import Portfolio from "./components/Portfolio";
import CompanyInfo from "./components/CompanyInfo";
import VisionMissionSection from "./components/VisionMissionSection";
import CeoMessage from "./components/CeoMessage";
import News from "./components/News";
import Careers from "./components/Careers";
import Culture from "./components/Culture";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <LangProvider>
      <CursorTrail />
      <Particles />
      <Navbar />
      <Hero />
      <Services />
      <StrengthsSection />
      <Portfolio />
      <CompanyInfo />
      <VisionMissionSection />
      <CeoMessage />
      <News />
      <Careers />
      <Culture />
      <Contact />
      <Footer />
    </LangProvider>
  );
}
