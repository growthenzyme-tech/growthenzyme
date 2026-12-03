
import Hero from "./components/sections/Hero";
import WhyGrowthEnzyme from "./components/sections/whyGrowthEnzyme";
import ReelShowcase from "./components/sections/ReelShowcase";
import CaseStudyFlip from "./components/sections/CaseStudyFlip";
import Services from "./components/sections/Services";
import Work from "./components/sections/Work";
import Process from "./components/sections/Process";
import Stats from "./components/sections/Stats";
// import ContactCTA from "./components/sections/ContactCTA";
import Footer from "./components/sections/Footer";
import LeadCapture from "./components/sections/LeadCapture";
export default function Home() {
  return (
    <main className="min-h-screen bg-white">

      <Hero />

      {/* Main Website Content */}
      <div className="w-full">
        <WhyGrowthEnzyme />
        <ReelShowcase />
        <CaseStudyFlip />
        <Services />
        {/* Services component goes here */}

        {/* Works component goes here */}
        <Work />
        {/* Process component goes here */}
        <Process />
        <Stats/>
        {/* <ContactCTA /> */}
        <LeadCapture />
<Footer />

      </div>

    </main>
  );
}
