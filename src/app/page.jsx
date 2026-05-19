import Link from 'next/link'

import { Button } from '@/components/Button'
import { ContactSection } from '@/components/ContactSection'
import { Container } from '@/components/Container'
import { FadeIn, FadeInStagger } from '@/components/FadeIn'
import { List, ListItem } from '@/components/List'
import { SectionIntro } from '@/components/SectionIntro'
import { StylizedImage } from '@/components/StylizedImage'
import { Testimonial } from '@/components/Testimonial'
import imageMeeting from '@/images/meeting.jpg'
import { RootLayout } from '@/components/RootLayout'

const specialties = [
  {
    title: 'Kitchen remodels',
    description: 'Cabinetry, tile, lighting, and smarter layouts for everyday use.',
  },
  {
    title: 'Bathroom updates',
    description: 'Clean finishes, better storage, and fixtures that hold up well.',
  },
  {
    title: 'Basement finishing',
    description: 'Comfortable lower levels designed for guests, work, or family time.',
  },
  {
    title: 'Interior renovations',
    description: 'Thoughtful updates that make older homes feel simpler and brighter.',
  },
]

const recentJobs = [
  {
    year: '2026',
    title: 'Scarsdale kitchen renovation',
    description:
      'A full first-floor kitchen update with custom storage, oak flooring, and improved natural light.',
  },
  {
    year: '2025',
    title: 'Rye primary bathroom remodel',
    description:
      'A dated bath was reworked with a walk-in shower, warm tile palette, and better built-in storage.',
  },
  {
    year: '2025',
    title: 'Larchmont basement finish',
    description:
      'An underused basement became a family lounge and guest space with durable materials and clean millwork.',
  },
]

function Specialties() {
  return (
    <div className="mt-24 rounded-4xl bg-neutral-950 py-20 sm:mt-32 sm:py-32 lg:mt-56">
      <Container>
        <FadeIn className="max-w-2xl">
          <h2 className="font-display text-3xl font-medium tracking-tight text-white sm:text-4xl">
            Modern renovations for homeowners across lower Westchester.
          </h2>
          <p className="mt-4 text-base text-neutral-300">
            Northline Renovation Co. focuses on practical, high-quality interior
            projects with dependable scheduling and clear communication from the
            first walkthrough to the final punch list.
          </p>
        </FadeIn>
        <FadeInStagger faster className="mt-12">
          <ul
            role="list"
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4"
          >
            {specialties.map((item) => (
              <li key={item.title}>
                <FadeIn>
                  <div className="rounded-3xl border border-white/10 px-6 py-7">
                    <p className="font-display text-xl font-semibold text-white">
                      {item.title}
                    </p>
                    <p className="mt-3 text-sm text-neutral-300">
                      {item.description}
                    </p>
                  </div>
                </FadeIn>
              </li>
            ))}
          </ul>
        </FadeInStagger>
      </Container>
    </div>
  )
}

function RecentJobs() {
  return (
    <>
      <SectionIntro
        eyebrow="Recent jobs"
        title="Recent renovation work built around real homes and real routines."
        id="projects"
        className="mt-24 sm:mt-32 lg:mt-40"
      >
        <p>
          We keep the scope focused, the materials timeless, and the finished
          spaces easy to live in.
        </p>
      </SectionIntro>
      <Container className="mt-16">
        <FadeInStagger className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {recentJobs.map((job) => (
            <FadeIn key={job.title} className="flex">
              <article className="relative flex w-full flex-col rounded-3xl p-6 ring-1 ring-neutral-950/5 transition hover:bg-neutral-50 sm:p-8">
                <p className="mt-6 flex gap-x-2 text-sm text-neutral-950">
                  <time dateTime={job.year} className="font-semibold">
                    {job.year}
                  </time>
                  <span className="text-neutral-300" aria-hidden="true">
                    /
                  </span>
                  <span>Completed project</span>
                </p>
                <p className="mt-6 font-display text-2xl font-semibold text-neutral-950">
                  {job.title}
                </p>
                <p className="mt-4 text-base text-neutral-600">
                  {job.description}
                </p>
                <Link
                  href="#contact"
                  className="mt-8 text-sm font-semibold text-neutral-950"
                >
                  Request a similar quote
                </Link>
              </article>
            </FadeIn>
          ))}
        </FadeInStagger>
      </Container>
    </>
  )
}

function AboutSection() {
  return (
    <>
      <SectionIntro
        eyebrow="About"
        title="A local renovation team that keeps the process straightforward."
        id="about"
        className="mt-24 sm:mt-32 lg:mt-40"
      >
        <p>
          We work with homeowners who want thoughtful updates without the usual
          confusion. Our projects are planned carefully, priced clearly, and
          built with reliable trades and durable finishes.
        </p>
      </SectionIntro>
      <Container className="mt-16">
        <div className="lg:flex lg:items-center lg:justify-end">
          <div className="flex justify-center lg:w-1/2 lg:justify-end lg:pr-12">
            <FadeIn className="w-135 flex-none lg:w-180">
              <StylizedImage
                src={imageMeeting}
                sizes="(min-width: 1024px) 41rem, 31rem"
                className="justify-center lg:justify-end"
              />
            </FadeIn>
          </div>
          <List className="mt-16 lg:mt-0 lg:w-1/2 lg:min-w-132 lg:pl-4">
            <ListItem title="Design guidance">
              We help narrow selections early so finishes, fixtures, and layout
              decisions feel cohesive before construction begins.
            </ListItem>
            <ListItem title="Detailed project planning">
              Each renovation starts with a clear scope, realistic allowances,
              and a schedule that homeowners can actually follow.
            </ListItem>
            <ListItem title="Respectful job sites">
              We protect adjacent rooms, communicate daily progress, and keep
              disruption as manageable as possible while work is underway.
            </ListItem>
            <ListItem title="Reliable craftsmanship">
              From tile and trim to paint and final hardware, the finishing work
              gets the same attention as the major construction steps.
            </ListItem>
          </List>
        </div>
      </Container>
    </>
  )
}

export const metadata = {
  description:
    'Northline Renovation Co. creates polished kitchen, bathroom, basement, and interior renovations for homeowners in Westchester County.',
}

export default function Home() {
  return (
    <RootLayout>
      <Container className="mt-24 sm:mt-32 md:mt-56" id="top">
        <FadeIn className="max-w-3xl">
          <h1 className="font-display text-5xl font-medium tracking-tight text-balance text-neutral-950 sm:text-7xl">
            Northline Renovation Co.
          </h1>
          <p className="mt-6 text-xl text-neutral-600">
            Modern home renovations for kitchens, bathrooms, basements, and
            well-used living spaces. We help Westchester homeowners update
            older homes with clean design, dependable planning, and thoughtful
            construction.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="#contact">Request a quote</Button>
            <Link
              href="#projects"
              className="inline-flex items-center rounded-full px-4 py-1.5 text-sm font-semibold text-neutral-950 ring-1 ring-neutral-950/15 transition hover:bg-neutral-950/5"
            >
              View recent jobs
            </Link>
          </div>
        </FadeIn>
      </Container>

      <Specialties />

      <RecentJobs />

      <div id="reviews">
        <Testimonial
          className="mt-24 sm:mt-32 lg:mt-40"
          client={{
            name: 'Megan and Chris T.',
            role: 'Kitchen renovation clients in Scarsdale',
          }}
        >
          Northline kept our project organized from the first walkthrough to
          the final fixtures. The schedule stayed clear, the crew was respectful
          in our home, and the finished kitchen feels like it has always
          belonged here.
        </Testimonial>
      </div>

      <AboutSection />

      <ContactSection />
    </RootLayout>
  )
}
