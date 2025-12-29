import { Hero } from '@/components/Hero'
import { Services } from '@/components/Services'
import { ConsultingProcess } from '@/components/ConsultingProcess'
import { GlobalPresence } from '@/components/GlobalPresence'
import { TrustSignals } from '@/components/TrustSignals'
import { PremiumCTA } from '@/components/PremiumCTA'

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <ConsultingProcess />
      <GlobalPresence />
      <TrustSignals />
      <PremiumCTA />
    </>
  )
}