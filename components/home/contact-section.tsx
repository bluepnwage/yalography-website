import type { LucideIcon } from "lucide-react";
import { Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";

const CONTACT_EMAIL = "yalography@gmail.com";
const CONTACT_PHONE_DISPLAY = "+33 6 47 82 19 03";
const CONTACT_PHONE_HREF = "tel:+33647821903";
const CONTACT_MAPS_URL = "https://maps.app.goo.gl/Cj1EKMCmqe98qZtX7";

const linkClassName =
  "rounded-sm text-gray-900 underline-offset-[0.2em] transition-[color,text-decoration-color] duration-150 ease-out hover:text-primary-600 hover:underline hover:decoration-[0.09em] focus-ring-site-compact dark:text-gray-50 dark:hover:text-primary-300";

type ContactMethod = {
  icon: LucideIcon;
  title: string;
  description: string;
  detail: ReactNode;
};

const methods: ContactMethod[] = [
  {
    icon: Mail,
    title: "Email",
    description: "I'm here to help with your session.",
    detail: (
      <a
        href={`mailto:${CONTACT_EMAIL}`}
        className={linkClassName}
      >
        {CONTACT_EMAIL}
      </a>
    )
  },
  {
    icon: MapPin,
    title: "Office",
    description: "Come say hello at the studio.",
    detail: (
      <address className="not-italic">
        <a
          href={CONTACT_MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClassName}
        >
          Rue de Palais de Justice
          <br />
          Marigot 97150, St Martin
        </a>
      </address>
    )
  },
  {
    icon: Phone,
    title: "Phone",
    description: "I reply Mon–Fri, 9am to 5pm AST.",
    detail: (
      <a
        href={CONTACT_PHONE_HREF}
        className={linkClassName}
      >
        {CONTACT_PHONE_DISPLAY}
      </a>
    )
  }
];

function FeaturedIcon({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span
      className="flex size-12 shrink-0 items-center justify-center rounded-full border border-border bg-background"
      aria-hidden
    >
      <span className="flex size-10 items-center justify-center rounded-full border border-border bg-card shadow-xs">
        <Icon
          className="size-5 text-foreground"
          strokeWidth={1.5}
          aria-hidden
        />
      </span>
    </span>
  );
}

export function ContactSection() {
  return (
    <section
      id="contact"
      className="border-t border-border bg-[color-mix(in_oklch,var(--background)_68%,var(--uu-gray-900)_32%)] py-[var(--site-section-gap)]"
      aria-labelledby="contact-heading"
    >
      <div className="site-container">
        <header className="mx-auto max-w-3xl text-center">
          <p className="mb-2 font-mono text-sm tracking-[0.06em] text-primary-500 uppercase dark:text-primary-400">
            Contact
          </p>
          <h2
            id="contact-heading"
            className="font-heading text-5xl font-medium tracking-tight text-balance text-gray-900 dark:text-gray-50"
          >
            Get in touch
          </h2>
          <p className="mt-4 text-pretty text-lg leading-loose text-gray-800 dark:text-gray-300">
            I’d love to hear from you about your shoot.
          </p>
        </header>

        <ul className="mt-10 grid gap-10 sm:grid-cols-2 md:mt-12 lg:grid-cols-3 lg:gap-8">
          {methods.map(({ icon, title, description, detail }) => (
            <li
              key={title}
              className="flex flex-col items-center text-center"
            >
              <FeaturedIcon icon={icon} />
              <h3 className="mt-4 font-heading text-xl font-medium text-gray-900 dark:text-gray-50">
                {title}
              </h3>
              <p className="mt-2 text-pretty text-lg leading-loose text-gray-800 dark:text-gray-300">
                {description}
              </p>
              <div className="mt-4 text-lg font-medium text-gray-900 dark:text-gray-50">{detail}</div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}