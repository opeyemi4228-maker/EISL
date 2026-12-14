import { Testimonial } from "@/components/ui/testimonial";

export default function Testimonials() {
  return (
    <section className="dark:bg-muted/25 bg-zinc-50 py-16 md:py-24">
      <div className="mx-auto max-w-2xl px-6 text-center">
        <p className="text-primary text-xs font-bold tracking-[0.28em] uppercase">
          Voices of the Commons
        </p>
      </div>
      <Testimonial
        quote="EISL taught me to lead from the future. The summit changed how our entire student body thinks about leadership — we came home with frameworks, not slogans."
        highlightedText="lead from the future"
        authorName="Amara Okafor"
        authorPosition="Delegate, African Students' Leadership Summit"
        authorImage="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=400&auto=format&fit=crop"
      />
    </section>
  );
}
