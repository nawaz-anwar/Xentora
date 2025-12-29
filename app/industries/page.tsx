import { IndustriesHero } from '@/components/industries/IndustriesHero'
import { IndustriesList } from '@/components/industries/IndustriesList'
import { IndustryExpertise } from '@/components/industries/IndustryExpertise'

export const metadata = {
  title: 'Industries - Xentora IT Solutions Across Sectors',
  description: 'Specialized IT consulting and software development solutions for startups, SaaS, fintech, healthcare, and e-commerce industries.',
}

export default function IndustriesPage() {
  return (
    <>
      <IndustriesHero />
      <IndustriesList />
      <IndustryExpertise />
    </>
  )
}