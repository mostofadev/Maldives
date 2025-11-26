import React from 'react'

import MarginSection from "@/components/ui/sections/MarginSection";
import AboutSectionOne from '../../components/page/about/AboutSectionOne';
import StatsSection from '../../components/page/about/StatsSection';
function page() {
  return (
     <MarginSection>
      <AboutSectionOne />
      <StatsSection />
     </MarginSection>
  )
}

export default page