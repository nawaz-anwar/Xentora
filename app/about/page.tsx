import { AboutHero } from '@/components/about/AboutHero'
import { ProcessSection } from '@/components/about/ProcessSection'
import { ValuesSection } from '@/components/about/ValuesSection'
import { TeamSection } from '@/components/about/TeamSection'

export const metadata = {
  title: 'About Xentora - Global IT Consulting Excellence',
  description: 'Learn about Xentora\'s mission to deliver world-class IT consulting and software engineering solutions for businesses worldwide.',
}

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <ProcessSection />
      <ValuesSection />
      <TeamSection />
    </>
  )
}