import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { stats } from '../data/portfolio';
import { gsap, ScrollTrigger } from '../lib/scroll';
import SectionLabel from './ui/SectionLabel';
import Reveal from './ui/Reveal';

const STATEMENT =
  'I work in Sales Admin at Kansai Nerolac. At CarryBee Express, I managed 731 key merchant accounts and built the internal dashboards and trackers that kept the operation running when a spreadsheet no longer could.';

/** Oversized statement whose words light up as you scroll past — like a lamp warming up. */
function ScrubStatement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce || !ref.current) return;
    const words = ref.current.querySelectorAll('[data-w]');
    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { opacity: 0.14 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top 80%', end: 'bottom 45%', scrub: true },
        },
      );
    });
    return () => ctx.revert();
  }, [reduce]);
  return (
    <p ref={ref} className="text-[clamp(1.9rem,4.6vw,4.4rem)] leading-[1.06] font-medium tracking-[-0.045em]" aria-label={STATEMENT}>
      {STATEMENT.split(' ').map((w, i) => {
        // Colour the employer names with their logo colours:
        // Kansai in logo blue, Nerolac in its signature pink-red, CarryBee Express in golden yellow.
        const clean = w.replace(/[^A-Za-z]/g, '');
        const brandColor =
          clean === 'Kansai'
            ? 'var(--brand-kansai)'
            : clean === 'Nerolac'
              ? 'var(--brand-nerolac)'
              : clean === 'CarryBee' || clean === 'Express'
                ? 'var(--brand-carrybee)'
                : undefined;
        return (
          <span
            key={i}
            data-w
            aria-hidden="true"
            style={brandColor ? { color: brandColor } : undefined}
            className={/dashboards|trackers|retention/.test(w) ? 'font-serif font-normal tracking-[-0.02em] italic' : ''}
          >
            {clean === 'Kansai' && (
              <img
                src="/logos/kansai-nerolac.png"
                alt=""
                className="mr-[0.16em] inline-block h-[0.8em] w-auto rounded-[0.1em] align-[-0.1em]"
              />
            )}
            {clean === 'CarryBee' && (
              <img
                src="/logos/carrybee-express.jpg"
                alt=""
                className="mr-[0.16em] inline-block h-[0.8em] w-auto rounded-[0.1em] align-[-0.1em]"
              />
            )}
            {w}{' '}
          </span>
        );
      })}
    </p>
  );
}

function Counter({ value, decimals, suffix }: { value: number; decimals: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? value : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const o = { v: 0 };
    const tw = gsap.to(o, { v: value, duration: 1.8, ease: 'power3.out', onUpdate: () => setN(o.v) });
    return () => {
      tw.kill();
    };
  }, [inView, value, reduce]);
  return (
    <span ref={ref} className="tabular-nums">
      {n.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export default function About() {
  useEffect(() => {
    ScrollTrigger.refresh();
  }, []);

  return (
    <section id="about" className="relative px-4 py-24 md:px-8 md:py-32" aria-labelledby="about-title">
      <div className="mb-14 flex items-end justify-between gap-6 md:mb-20">
        <SectionLabel index="01">About</SectionLabel>
        <h2 id="about-title" className="sr-only">
          About me
        </h2>
      </div>

      <div className="grid gap-16 md:grid-cols-12">
        <div className="md:col-span-11">
          <ScrubStatement />
        </div>
      </div>

      <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-[2px] border border-line bg-line md:mt-24 md:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} className="bg-bg p-6 md:p-8">
            <div className="text-[clamp(2.6rem,5vw,4.5rem)] leading-none font-medium tracking-[-0.05em]">
              <Counter {...s} />
            </div>
            <div className="mt-4 text-sm text-muted">{s.label}</div>
          </Reveal>
        ))}
      </div>

    </section>
  );
}
