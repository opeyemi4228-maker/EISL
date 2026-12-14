import { programmes } from "@/data/aslc";
import {
  AslcHero,
  Blocks,
  CallToAction,
  Heading,
  TextLink,
} from "@/components/aslc/Blocks";
import Reveal from "@/components/shared/Reveal";
import { Section } from "@/components/shared/Section";

export const metadata = {
  title: "Programmes",
  description: programmes.blocks[2].text,
};

export default function AslcProgrammesPage() {
  const [lead, ...introduction] = programmes.blocks;

  return (
    <>
      <AslcHero
        eyebrow="Programmes"
        title={programmes.title}
        lead={lead.text}
        imageId="1531482615713-2afd69097998"
        imageAlt="Two colleagues working through a problem at a laptop"
      />

      <Section>
        <div className="max-w-3xl">
          <Blocks blocks={introduction} />
        </div>
      </Section>

      <Section alt id="core-programmes">
        <Heading title="Core programmes" />
        <ol className="mt-14">
          {programmes.items.map((programme, index) => (
            <li key={programme.name} className="border-t-2 py-10">
              <Reveal>
                <div className="grid gap-6 lg:grid-cols-2 lg:gap-20">
                  <div>
                    <p className="text-muted-foreground flex gap-4 font-mono text-xs">
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <span>{programme.cadence}</span>
                    </p>
                    <h3 className="mt-4 text-xl font-bold tracking-tight text-balance uppercase sm:text-2xl">
                      {programme.name}
                    </h3>
                  </div>
                  <div>
                    <Blocks
                      blocks={programme.paragraphs.map((text) => ({
                        type: "p",
                        text,
                      }))}
                    />
                    {programme.output ? (
                      <p className="border-primary mt-6 border-l-2 pl-5 leading-relaxed">
                        <span className="font-bold">Expected output: </span>
                        {programme.output}
                      </p>
                    ) : (
                      <TextLink label="Visit the Summit" href="/aslc/summit" />
                    )}
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      <CallToAction
        title="Take part in ASLC programmes."
        actions={[
          { label: "Explore membership", href: "/aslc/membership" },
          { label: "Explore the Academy", href: "/aslc/academy" },
        ]}
      />
    </>
  );
}
