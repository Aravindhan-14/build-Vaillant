import Reveal from "./Reveal";

export default function Testimonial() {
  return (
    <section className="py-24 md:py-32 bg-white text-ink text-center">
      <div className="max-w-[1320px] mx-auto px-6 md:px-8">
        <Reveal className="font-display text-[70px] text-violet leading-none">&ldquo;</Reveal>
        <Reveal delay={0.1}>
          <blockquote className="font-display text-[20px] md:text-[32px] font-medium max-w-3xl mx-auto mt-3 leading-snug">
            They didn&apos;t just launch our platform — they stayed with it, kept
            improving it, and treated it like their own product.
          </blockquote>
        </Reveal>
        <Reveal delay={0.2}>
          <cite className="block mt-6 not-italic text-sm text-ink/45">
            Operations Lead, growth-stage technology company
          </cite>
        </Reveal>
      </div>
    </section>
  );
}
