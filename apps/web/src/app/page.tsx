import SiteHeader from "@/components/web/SiteHeader";
import Hero from "@/components/web/Hero";
import Pillars from "@/components/web/Pillars";
import AppPreview from "@/components/web/AppPreview";
import GetStarted from "@/components/web/GetStarted";
import Footer from "@/components/web/Footer";

export default function MarketingPage() {
  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <SiteHeader />
      <main>
        <Hero />
        <Pillars />
        <AppPreview />
        <GetStarted />
      </main>
      <Footer />
    </div>
  );
}
