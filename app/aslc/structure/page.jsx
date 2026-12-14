import { structure } from "@/data/aslc";
import { AslcHero, Blocks } from "@/components/aslc/Blocks";
import Reveal from "@/components/shared/Reveal";
import { Section } from "@/components/shared/Section";

export const metadata = {
  title: "Our Continental Structure",
  description: structure.blocks[0].text,
};

export default function AslcStructurePage() {
  return (
    <>
      <AslcHero
        eyebrow="Our Continental Structure"
        title={structure.title}
        lead={structure.blocks[0].text}
        imageId="1444723121867-7a241cacace9"
        imageAlt="City skyline at dusk"
      />

      <Section>
        <ol>
          {structure.levels.map((level) => (
            <li key={level.level} className="border-t-2 py-8 md:py-10">
              <Reveal>
                <div className="grid gap-4 lg:grid-cols-[14rem_1fr_1fr] lg:gap-10">
                  <p className="text-primary font-mono text-sm">{level.level}</p>
                  <h2 className="text-xl font-bold tracking-tight text-balance uppercase sm:text-2xl">
                    {level.title}
                  </h2>
                  <p className="text-foreground/80 leading-relaxed">
                    {level.description}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
        <div className="mt-10 max-w-3xl">
          <Blocks
            blocks={structure.closing.map((text) => ({ type: "p", text }))}
          />
        </div>
      </Section>
    </>
  );
}
