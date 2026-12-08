import { ContactForm } from "@/components/contact/ContactForm"
import { Reveal } from "@/components/motion/Reveal"
import Social from "@/components/Social"
import { SectionHeading } from "@/components/site/SectionHeading"
import { contactInfo } from "@/lib/site-data"

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 py-24 xl:py-32"
    >
      <div className="container mx-auto">
        <SectionHeading
          id="contact"
          index="05"
          eyebrow="Contact"
          lead="Open to full-time roles and freelance work. Messages here go straight to my inbox."
        >
          Let&apos;s <span className="italic text-accent-text">talk.</span>
        </SectionHeading>
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <dl className="border-t border-border">
              {contactInfo.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col gap-1 border-b border-border py-5"
                >
                  <dt className="text-sm text-muted">{item.title}</dt>
                  <dd className="break-words text-xl text-text">
                    {item.href ? (
                      <a
                        href={item.href}
                        className="underline decoration-border underline-offset-4 transition-colors hover:text-accent-text hover:decoration-current"
                      >
                        {item.description}
                      </a>
                    ) : (
                      item.description
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <Social
              containerStyles="mt-8 flex gap-2"
              iconStyles="flex h-11 w-11 items-center justify-center rounded-full border border-border text-text transition-colors hover:border-text"
            />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
