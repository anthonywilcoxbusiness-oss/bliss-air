import {
  BeforeAfterSection,
  CTASection,
  FAQSection,
  FeaturesSection,
  HeroSection,
  ProcessSection,
  SocialProofSection,
  WhyItMattersSection,
} from "@/components/sections";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 scroll-smooth">
      <SiteHeader />
      <main>
        <HeroSection />
        <FeaturesSection />
        <WhyItMattersSection />
        <BeforeAfterSection />
        <ProcessSection />
        <SocialProofSection />
        <FAQSection />
        <CTASection />
      </main>
      <SiteFooter />
    </div>
  );
}
