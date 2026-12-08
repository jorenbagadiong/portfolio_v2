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
          Let&apos;s <span className="text-accent-text">talk.</span>
        </SectionHeading>
        <div className="grid grid-cols-1 gap-10 xl:grid-cols-[1fr_1.2fr] xl:gap-16">
          <Reveal>
            <ul className="flex flex-col gap-4">
              {contactInfo.map((item) => (
                <li
                  key={item.title}
                  className="flex items-center gap-4 rounded-xl border border-border bg-surface p-4 backdrop-blur-md"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-border text-xl text-accent-text">
                    <item.icon aria-hidden />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-muted">{item.title}</p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="break-words text-text underline-offset-4 transition-colors hover:text-accent-text hover:underline"
                      >
                        {item.description}
                      </a>
                    ) : (
                      <p className="break-words text-text">
                        {item.description}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <Social
              containerStyles="mt-8 flex gap-5"
              iconStyles="w-10 h-10 border border-accent rounded-full flex justify-center items-center text-accent-text text-base hover:bg-accent hover:text-on-accent transition-all duration-300"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
