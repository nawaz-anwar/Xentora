import { CaseStudiesHero } from '@/components/case-studies/CaseStudiesHero'
import { CaseStudiesList } from '@/components/case-studies/CaseStudiesList'
import { ResultsShowcase } from '@/components/case-studies/ResultsShowcase'

export const metadata = {
  title: 'Case Studies - Xentora Success Stories',
  description: 'Explore our successful IT consulting and software development projects across various industries and technologies.',
}

export default function CaseStudiesPage() {
  return (
    <>
      <CaseStudiesHero />
      <CaseStudiesList />
      <ResultsShowcase />
    </>
  )
}