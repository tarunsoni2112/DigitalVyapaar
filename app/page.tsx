import FinsycOriginalHeader from "@/components/templates/finance-management-landing-page-finsyc/Header 01 Finsyc";
import OriginaFinsycFeature from "@/components/templates/finance-management-landing-page-finsyc/Feature 01 Finsyc";
import FinsycOriginal4step from "@/components/templates/finance-management-landing-page-finsyc/How it Works 01 Finsyc";
import WhyChooseUs01Finsyc from "@/components/templates/finance-management-landing-page-finsyc/Why Choose us 01 Finsyc";
import Pricing01Finsyc from "@/components/templates/finance-management-landing-page-finsyc/Pricing Plan 01 Finsyc";
import Blog01Finsyc from "@/components/templates/finance-management-landing-page-finsyc/blog 01 Finsyc";
import CtaWithFooter01Finsyc from "@/components/templates/finance-management-landing-page-finsyc/Footer 01 Finsyc";

export default function Home() {
  return (
    <main className="w-full min-h-screen bg-white">
      <FinsycOriginalHeader />
      <OriginaFinsycFeature />
      <FinsycOriginal4step />
      <WhyChooseUs01Finsyc />
      <Pricing01Finsyc />
      <Blog01Finsyc />
      <CtaWithFooter01Finsyc />
    </main>
  );
}


