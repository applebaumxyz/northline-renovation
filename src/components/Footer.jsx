import Link from 'next/link'

import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { Logo } from '@/components/Logo'

const navigation = [
  {
    title: 'Browse',
    links: [
      { title: 'Recent jobs', href: '#projects' },
      { title: 'About', href: '#about' },
      { title: 'Testimonials', href: '#reviews' },
      { title: 'Request a quote', href: '#contact' },
    ],
  },
  {
    title: 'Services',
    links: [
      { title: 'Kitchen remodels', href: '#projects' },
      { title: 'Bathroom updates', href: '#projects' },
      { title: 'Basement finishing', href: '#projects' },
      { title: 'Interior renovations', href: '#about' },
    ],
  },
  {
    title: 'Contact',
    links: [
      { title: '(914) 555-0142', href: 'tel:+19145550142' },
      {
        title: 'hello@northlinerenovation.com',
        href: 'mailto:hello@northlinerenovation.com',
      },
      { title: 'Rye, New York', href: '#contact' },
    ],
  },
]

function Navigation() {
  return (
    <nav>
      <ul role="list" className="grid grid-cols-2 gap-8 sm:grid-cols-3">
        {navigation.map((section, sectionIndex) => (
          <li key={sectionIndex}>
            <div className="font-display text-sm font-semibold tracking-wider text-neutral-950">
              {section.title}
            </div>
            <ul role="list" className="mt-4 text-sm text-neutral-700">
              {section.links.map((link, linkIndex) => (
                <li key={linkIndex} className="mt-4">
                  <Link
                    href={link.href}
                    className="transition hover:text-neutral-950"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function ContactSummary() {
  return (
    <div className="max-w-sm">
      <h2 className="font-display text-sm font-semibold tracking-wider text-neutral-950">
        Northline Renovation Co.
      </h2>
      <p className="mt-4 text-sm text-neutral-700">
        Clean, well-managed home renovations for homeowners in Rye, Larchmont,
        Harrison, Scarsdale, and nearby Westchester neighborhoods.
      </p>
      <p className="mt-6 text-sm text-neutral-700">
        Mon-Fri, 8am-5pm
        <br />
        By appointment for in-home consultations
      </p>
    </div>
  )
}

export function Footer() {
  return (
    <Container as="footer" className="mt-24 w-full sm:mt-32 lg:mt-40">
      <FadeIn>
        <div className="grid grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-2">
          <Navigation />
          <div className="flex lg:justify-end">
            <ContactSummary />
          </div>
        </div>
        <div className="mt-24 mb-20 flex flex-wrap items-end justify-between gap-x-6 gap-y-4 border-t border-neutral-950/10 pt-12">
          <Link href="/" aria-label="Home">
            <Logo className="h-8" fillOnHover />
          </Link>
          <p className="text-sm text-neutral-700">
            © Northline Renovation Co. {new Date().getFullYear()}
          </p>
        </div>
      </FadeIn>
    </Container>
  )
}
