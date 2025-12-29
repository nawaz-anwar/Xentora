import { ServicesHero } from '@/components/services/ServicesHero'
import { ServicesList } from '@/components/services/ServicesList'
import { TechStack } from '@/components/services/TechStack'
import { ProcessOverview } from '@/components/services/ProcessOverview'

export const metadata = {
  title: 'Services - Xentora IT Consulting & Software Development',
  description: 'Comprehensive IT consulting and software development services including web development, mobile apps, cloud solutions, and custom software.',
}

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesList />
      <TechStack />
      <ProcessOverview />
    </>
  )
}