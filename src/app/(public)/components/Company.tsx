'use client';

import { motion } from 'framer-motion';

import { AFROGENITOR_WORDMARK } from './afrogenitorWordmark';
import SectionHeading from './SectionHeading';

// The one place on this site that is deliberately NOT in the Prompt palette.
// Afrogenitor is a separate company with its own brand, so its panel is shown
// in its own colours (sand ground, wet-sand ink, malachite accent), like a
// letterhead laid on a dark desk. Values mirror Psyfo/afrogenitor-web tokens.
const AFRO = {
  sand: '#E6DCC8',
  sandSunken: '#DCCFB5',
  bone: '#EFE8DA',
  ink: '#2A241E',
  inkMuted: '#5C5245',
  line: '#C9BCA6',
  malachite: '#1C6E51',
} as const;

const SITE = 'https://afrogenitor.com';

// The mark is a sona: one unbroken line drawn around a grid of dots. Path and
// dot positions are the company's own (afrogenitor-web src/app/icon.svg).
const MARK_PATH =
  'M0.5 1.5 Q1 2 1.5 2.5 Q2 3 2.5 3.5 Q3 4 3.5 3.5 Q4 3 4.5 2.5 Q5 2 5.5 1.5 Q6 1 5.5 0.5 Q5 0 4.5 0.5 Q4 1 3.5 1.5 Q3 2 2.5 2.5 Q2 3 1.5 3.5 Q1 4 0.5 3.5 Q0 3 0.5 2.5 Q1 2 1.5 1.5 Q2 1 2.5 0.5 Q3 0 3.5 0.5 Q4 1 4.5 1.5 Q5 2 5.5 2.5 Q6 3 5.5 3.5 Q5 4 4.5 3.5 Q4 3 3.5 2.5 Q3 2 2.5 1.5 Q2 1 1.5 0.5';
const MARK_DOTS = [
  [1, 1],
  [1, 3],
  [3, 1],
  [3, 3],
  [5, 1],
  [5, 3],
] as const;

const services = [
  {
    title: 'Data and event systems',
    fit: 'Systems of record · integrations · real-time products',
  },
  {
    title: 'AI-native systems',
    fit: 'Assistants and agents · search over your own knowledge · decision support',
  },
  {
    title: 'Product engineering',
    fit: 'New products · rebuilds · a second team on a deadline',
  },
  {
    title: 'Platform and infrastructure',
    fit: 'Cloud and on-premises · a first platform · clean-up after an incident',
  },
];

const engagements = [
  'Fixed-term contract',
  'Embedded senior engineer',
  'Advisory and review',
];

function Lockup() {
  return (
    <span className='flex items-center gap-[9px]' role='img' aria-label='afrogenitor'>
      <svg
        viewBox='-0.8 -0.8 7.6 5.6'
        className='w-auto h-[30px]'
        aria-hidden='true'
      >
        <motion.path
          d={MARK_PATH}
          fill='none'
          stroke={AFRO.ink}
          strokeWidth={0.28}
          strokeLinecap='round'
          strokeLinejoin='round'
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 1.8, ease: 'easeInOut', delay: 0.2 }}
        />
        {MARK_DOTS.map(([cx, cy], i) => (
          <motion.circle
            key={`${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r={0.2}
            fill={AFRO.ink}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.3, delay: 0.2 + i * 0.12 }}
          />
        ))}
        <motion.circle
          cx={1.5}
          cy={0.5}
          r={0.266}
          fill={AFRO.malachite}
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.35, ease: 'backOut', delay: 2 }}
          style={{ transformOrigin: '1.5px 0.5px' }}
        />
      </svg>
      <svg
        viewBox={AFROGENITOR_WORDMARK.viewBox}
        className='w-auto h-[22px]'
        aria-hidden='true'
      >
        <path d={AFROGENITOR_WORDMARK.d} fill={AFRO.ink} />
      </svg>
    </span>
  );
}

export default function Company() {
  return (
    <section id='company' className='mx-auto px-6 py-16 max-w-4xl'>
      <SectionHeading>Company</SectionHeading>
      <motion.p
        initial={{ y: 24, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
        className='mb-3 font-cmd text-[var(--color-accent)] text-sm'
      >
        <span className='text-[var(--color-foreground)]/50'>~/$</span> ssh
        afrogenitor.com
      </motion.p>
      <motion.p
        initial={{ y: 24, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5, ease: 'easeOut', delay: 0.15 }}
        className='mb-8 max-w-2xl font-cmd text-[var(--color-foreground)]/70 text-sm md:text-base leading-relaxed'
      >
        This site is the personal side: what I am building and how I think.
        Work for companies now runs through Afrogenitor, the engineering
        company I founded in 2026. Different host, different colours, same
        engineer.
      </motion.p>

      <motion.div
        initial={{ y: 24, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: 'easeOut', delay: 0.2 }}
        className='rounded-[10px] overflow-hidden font-sans'
        style={{ background: AFRO.sand, color: AFRO.ink }}
      >
        <div className='p-6 sm:p-9 md:p-11'>
          <div className='flex flex-wrap justify-between items-center gap-x-6 gap-y-4'>
            <a
              href={SITE}
              target='_blank'
              rel='noopener noreferrer'
              data-umami-event='afrogenitor-click'
              data-umami-event-source='panel-lockup'
              className='hover:opacity-80 transition-opacity'
            >
              <Lockup />
            </a>
            <span
              className='flex items-center gap-2 font-cmd text-[11px] uppercase tracking-[0.08em]'
              style={{ color: AFRO.inkMuted }}
            >
              <span
                aria-hidden
                className='inline-block rounded-full w-1.5 h-1.5'
                style={{ background: AFRO.malachite }}
              />
              Operational · Cape Town · taking contracts
            </span>
          </div>

          <h3 className='mt-10 md:mt-12 max-w-xl font-bold text-3xl sm:text-4xl md:text-[44px] leading-[1.05] tracking-tight'>
            Systems that remember where they began.
          </h3>
          <p
            className='mt-5 max-w-xl text-base md:text-lg leading-relaxed'
            style={{ color: AFRO.inkMuted }}
          >
            Afrogenitor designs and builds systems for teams who need to know
            where their data came from, how it changed, and why. Senior
            engineering, on contract or embedded.
          </p>

          <ul
            className='gap-px grid grid-cols-1 sm:grid-cols-2 mt-9 border rounded-md overflow-hidden'
            style={{ background: AFRO.line, borderColor: AFRO.line }}
          >
            {services.map((s) => (
              <li
                key={s.title}
                className='p-4 sm:p-5'
                style={{ background: AFRO.bone }}
              >
                <p className='font-bold text-[15px]'>{s.title}</p>
                <p
                  className='mt-1.5 text-[13px] leading-snug'
                  style={{ color: AFRO.inkMuted }}
                >
                  {s.fit}
                </p>
              </li>
            ))}
          </ul>

          <p
            className='flex flex-wrap items-center gap-x-3 gap-y-1 mt-5 font-cmd text-xs'
            style={{ color: AFRO.inkMuted }}
          >
            {engagements.map((e, i) => (
              <span key={e} className='flex items-center gap-3'>
                {i > 0 && (
                  <span aria-hidden style={{ color: AFRO.malachite }}>
                    |
                  </span>
                )}
                {e}
              </span>
            ))}
          </p>

          <div className='flex flex-wrap items-center gap-3 mt-9'>
            <a
              href={`${SITE}/#contact`}
              target='_blank'
              rel='noopener noreferrer'
              data-umami-event='afrogenitor-click'
              data-umami-event-source='panel-start-conversation'
              className='hover:opacity-90 px-5 py-3 rounded font-cmd text-sm transition-opacity'
              style={{ background: AFRO.malachite, color: AFRO.bone }}
            >
              Start a conversation ↗
            </a>
            <a
              href={`${SITE}/#services`}
              target='_blank'
              rel='noopener noreferrer'
              data-umami-event='afrogenitor-click'
              data-umami-event-source='panel-what-we-build'
              className='hover:bg-black/5 px-5 py-3 border rounded font-cmd text-sm transition-colors'
              style={{ borderColor: AFRO.ink, color: AFRO.ink }}
            >
              What we build ↗
            </a>
          </div>
        </div>

        <div
          className='flex flex-wrap justify-between gap-x-6 gap-y-1 px-6 sm:px-9 md:px-11 py-4 font-cmd text-[10px] uppercase tracking-[0.1em]'
          style={{ background: AFRO.sandSunken, color: AFRO.inkMuted }}
        >
          <span>
            Afrogenitor (Pty) Ltd · Reg. 2026/092615/07 · Cape Town, South
            Africa
          </span>
          <span>origin · lineage · relation</span>
        </div>
      </motion.div>
    </section>
  );
}
