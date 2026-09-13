import Nav from "@/components/ui/Nav";
import ScrollPlant from "@/components/ui/ScrollPlant";
import StickyCTA from "@/components/ui/StickyCTA";
import { VisitDialogProvider } from "@/components/ui/VisitDialog";

import Hero from "@/components/sections/Hero";
import Welcome from "@/components/sections/Welcome";
import ADay from "@/components/sections/ADay";
import Programs from "@/components/sections/Programs";
import Approach from "@/components/sections/Approach";
import Care from "@/components/sections/Care";
import ParentQuestions from "@/components/sections/ParentQuestions";
import Gallery from "@/components/sections/Gallery";
import LittleMoments from "@/components/sections/LittleMoments";
import Facilities from "@/components/sections/Facilities";
import Admissions from "@/components/sections/Admissions";
import Faq from "@/components/sections/Faq";
import Invitation from "@/components/sections/Invitation";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/sections/Footer";

/**
 * The page is one continuous story:
 * curiosity → play → explore → learn → grow → belong.
 * Section order is the narrative, so it is kept flat and readable here.
 */
export default function Page() {
  return (
    <VisitDialogProvider>
      <Nav />
      <ScrollPlant />

      <main>
        <Hero />             {/* curiosity  */}
        <Welcome />          {/* who we are */}
        <ADay />             {/* the day    */}
        <Programs />         {/* growth     */}
        <Approach />         {/* how        */}
        <Care />             {/* trust      */}
        <ParentQuestions />  {/* trust      */}
        <Gallery />          {/* proof      */}
        <LittleMoments />    {/* feeling    */}
        <Facilities />       {/* the place  */}
        <Admissions />       {/* the step   */}
        <Faq />              {/* clarity    */}
        <Invitation />       {/* belong     */}
        <FinalCTA />         {/* nightfall  */}
      </main>

      <Footer />
      <StickyCTA />
    </VisitDialogProvider>
  );
}
