import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Features } from "@/components/sections/Features";
import { Compliance } from "@/components/sections/Compliance";
import { EmployeeSimplicity } from "@/components/sections/EmployeeSimplicity";
import { Regulations } from "@/components/sections/Regulations";
import { Contact } from "@/components/sections/Contact";
import { SmallBusiness } from "@/components/sections/SmallBusiness";
import { AllMeasured } from "@/components/sections/AllMeasured";
import { Pricing } from "@/components/sections/Pricing";
import { PaperObjection } from "@/components/sections/PaperObjection";
import { Footer } from "@/components/layout/Footer";
import { Comparison } from "@/components/sections/Comparison";
import { Faq } from "@/components/sections/Faq";
import { HomeStructuredData } from "@/components/seo/StructuredData";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/30">
      <HomeStructuredData />
      <Navbar />
      <Hero />
      <SmallBusiness />
      <Features />
      <AllMeasured />
      <EmployeeSimplicity />
      <Compliance />
      <Regulations />
      <PaperObjection />
      <Comparison />
      <Pricing />
      <Faq />
      <Contact />

      {/* Simple Footer */}
      <Footer />
    </main>
  );
}
