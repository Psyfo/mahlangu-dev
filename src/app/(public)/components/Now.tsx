'use client';

import { motion } from 'framer-motion';

import SectionHeading from './SectionHeading';

type Entry = {
  verb: string;
  text: string;
  link?: { label: string; href: string; external?: boolean };
};

// The /now page, as a file the shell can read. Verbs lead; detail lives in
// the Projects slides below. public/now.md mirrors this list for anyone who
// actually curls it; update both together.
const entries: Entry[] = [
  {
    verb: 'running',
    text: 'Afrogenitor, a software engineering company in Cape Town. Contract and embedded work.',
    link: { label: 'afrogenitor.com', href: 'https://afrogenitor.com', external: true },
  },
  {
    verb: 'building',
    text: 'BYO Pulse, a civic information platform. Bulawayo is live and more cities are planned.',
    link: { label: 'byopulse.com', href: 'https://byopulse.com', external: true },
  },
  {
    verb: 'growing',
    text: 'uVelaphi, a library of African customs, names, dishes and garments. 1,100+ entries so far.',
    link: { label: 'uvelaphi.com', href: 'https://uvelaphi.com', external: true },
  },
  {
    verb: 'embedded',
    text: 'with a product agency in Cape Town as a senior engineer, through Afrogenitor.',
  },
  {
    verb: 'exploring',
    text: 'agentic systems with grounded answers, evals in CI and human review.',
  },
  {
    verb: 'for-work',
    text: 'contract and embedded work goes through Afrogenitor.',
    link: { label: 'start a conversation', href: 'https://afrogenitor.com/#contact', external: true },
  },
];

export default function Now() {
  return (
    <section id='now' className='mx-auto px-6 py-24 md:py-28 max-w-4xl'>
      <SectionHeading>Now</SectionHeading>
      <motion.p
        initial={{ y: 24, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
        className='mb-8 font-cmd text-[var(--color-accent)] text-sm'
      >
        <span className='text-[var(--color-foreground)]/50'>~/$</span> cat
        now.md
        <span className='ml-3 text-[var(--color-foreground)]/40'>
          # 2026-11
        </span>
      </motion.p>
      <ul className='space-y-5'>
        {entries.map((e, i) => (
          <motion.li
            key={e.verb}
            initial={{ y: 24, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{
              duration: 0.5,
              ease: 'easeOut',
              delay: 0.15 + i * 0.08,
            }}
            className='font-cmd text-base md:text-lg leading-relaxed'
          >
            <span className='mr-3 text-[var(--color-accent)]'>$</span>
            <span className='font-bold text-[var(--color-foreground)]'>
              {e.verb}
            </span>{' '}
            <span className='text-[var(--color-foreground)]/70'>{e.text}</span>
            {e.link && (
              <>
                {' '}
                <a
                  href={e.link.href}
                  target={e.link.external ? '_blank' : undefined}
                  rel={e.link.external ? 'noopener noreferrer' : undefined}
                  className='text-[var(--color-accent)] hover:underline whitespace-nowrap'
                >
                  {e.link.label} {e.link.external ? '↗' : '→'}
                </a>
              </>
            )}
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
