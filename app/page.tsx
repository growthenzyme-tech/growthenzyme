
import Hero from "./components/sections/Hero";
import ReelShowcase from "./components/sections/ReelShowcase";
import WhyGrowthEnzyme from "./components/sections/WhyGrowthEnzyme";
import Work from "./components/sections/Work";
import Process from "./components/sections/Process";
import Stats from "./components/sections/Stats";
// import ContactCTA from "./components/sections/ContactCTA";
import Footer from "./components/sections/Footer";
import LeadCapture from "./components/sections/LeadCapture";
export default function Home() {
  return (
    <main className="min-h-screen bg-surface-neutral">

      <Hero />

      {/* Main Website Content */}
      <div className="w-full">
        <ReelShowcase />
        <WhyGrowthEnzyme />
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
