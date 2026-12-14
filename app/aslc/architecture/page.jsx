import { home, platforms } from "@/data/aslc";
import {
  AslcHero,
  CallToAction,
  Split,
  TextLink,
} from "@/components/aslc/Blocks";

export const metadata = {
  title: "Our Architecture",
  description: home.ecosystem.lead,
};

// Platforms that also have a page of their own.
const pages = {
  academy: { label: "Visit the Academy", href: "/aslc/academy" },
  magazine: { label: "Research & publications", href: "/aslc/research" },
  summit: { label: "Visit the Summit", href: "/aslc/summit" },
};

export default function AslcArchitecturePage() {
  return (
    <>
      <AslcHero
        eyebrow="Our Architecture"
        title={home.ecosystem.title}
        lead={home.ecosystem.lead}
        imageId="1511578314322-379afb476865"
        imageAlt="Empty assembly hall with a timber ceiling"
      />

      {platforms.map((platform, index) => (
        <Split
          key={platform.slug}
          id={platform.slug}
          alt={index % 2 === 1}
          eyebrow={platform.tagline}
          title={platform.name}
          blocks={platform.blocks}
        >
          {pages[platform.slug] && <TextLink {...pages[platform.slug]} />}
        </Split>
      ))}

      <CallToAction
        title={home.ambition.title}
        actions={[
          { label: "Explore membership", href: "/aslc/membership" },
          { label: "Our programmes", href: "/aslc/programmes" },
        ]}
      />
    </>
  );
}
