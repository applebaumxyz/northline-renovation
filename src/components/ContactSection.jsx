import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { Offices } from '@/components/Offices'

export function ContactSection() {
  return (
    <Container className="mt-24 sm:mt-32 lg:mt-40" id="contact">
      <FadeIn className="-mx-6 rounded-4xl bg-neutral-950 px-6 py-20 sm:mx-0 sm:py-32 md:px-12">
        <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-[minmax(0,1fr)_22rem]">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-medium text-balance text-white sm:text-4xl">
              Request a quote
            </h2>
            <p className="mt-6 text-lg text-neutral-300">
              Planning a kitchen, bathroom, basement, or interior renovation?
              Share a few details and we’ll follow up with next steps and a time
              to walk through the space.
            </p>
            <div className="mt-6 flex">
              <Button href="mailto:hello@northlinerenovation.com" invert>
                Contact us
              </Button>
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 px-6 py-8">
            <h3 className="font-display text-base font-semibold text-white">
              Contact details
            </h3>
            <dl className="mt-6 space-y-4 text-sm text-neutral-300">
              <div>
                <dt className="text-white">Phone</dt>
                <dd>(914) 555-0142</dd>
              </div>
              <div>
                <dt className="text-white">Email</dt>
                <dd>hello@northlinerenovation.com</dd>
              </div>
            </dl>
            <div className="mt-10 border-t border-white/10 pt-10">
              <h3 className="font-display text-base font-semibold text-white">
                Showroom and service area
              </h3>
              <Offices invert className="mt-6 grid grid-cols-1 gap-8" />
            </div>
          </div>
        </div>
      </FadeIn>
    </Container>
  )
}
