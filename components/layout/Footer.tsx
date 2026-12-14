import { site } from "@/data/site";
import { Footer7 } from "@/components/ui/footer-7";

// EISL-specific data for the Footer7 block, following the master sitemap.
const sections = [
  {
    title: "Institute",
    links: [
      { name: "About", href: "/about" },
      { name: "Academics", href: "/academics" },
      { name: "Research", href: "/research" },
      { name: "Innovation Lab", href: "/innovation-lab" },
    ],
  },
  {
    title: "Engage",
    links: [
      { name: "Leadership Platforms", href: "/leadership-platforms" },
      { name: "Student Leadership Council", href: "/aslc" },
      { name: "Events", href: "/events" },
      { name: "Admissions", href: "/admissions" },
      { name: "Partnerships", href: "/partnerships" },
    ],
  },
  {
    title: "Connect",
    links: [
      { name: "News & Insights", href: "/news-insights" },
      { name: "Global Commons", href: "/global-commons" },
      { name: "Contact", href: "/contact" },
    ],
  },
];

const legalLinks = [
  { name: "Terms and Conditions", href: "#" },
  { name: "Privacy Policy", href: "#" },
];

export default function Footer() {
  return (
    <footer className="border-t">
      <Footer7
        logo={{
          url: "/",
          src: "/images/EISL_LOGO.png",
          alt: `${site.name} crest`,
          title: site.shortName,
        }}
        description={`${site.signature} ${site.mission}`}
        sections={sections}
        copyright={`© ${new Date().getFullYear()} ${site.name}. All rights reserved.`}
        legalLinks={legalLinks}
      />
    </footer>
  );
}
