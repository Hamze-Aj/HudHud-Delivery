import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { AtAGlance } from "@/components/sections/at-a-glance";
import { TrustedPartners } from "@/components/sections/trusted-partners";
import { Contact } from "@/components/sections/contact";
import { ForBusiness } from "@/components/sections/for-business";
import { PartnerPortal } from "@/components/sections/partner-portal";
import { BecomePartner } from "@/components/sections/become-partner";
import { Careers } from "@/components/sections/careers";
import { AppDownload } from "@/components/sections/app-download";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <Hero />
      <Services />
      <AtAGlance />
      <TrustedPartners />
      <Contact />
      <ForBusiness />
      <PartnerPortal />
      <BecomePartner />
      <Careers />
      <AppDownload />
    </main>
  );
}
