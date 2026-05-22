import SiteHeader from "@/components/SiteHeader";
import Hero from "@/components/Hero";
import Pillars from "@/components/Pillars";
import AppPreview from "@/components/AppPreview";
import GetStarted from "@/components/GetStarted";
import Footer from "@/components/Footer";

export default function LandingPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <hr className="hairline" />
        <Pillars />
        <hr className="hairline" />
        <AppPreview />
        <hr className="hairline" />
        <GetStarted />
      </main>
      <Footer />
    </>
  );
}
