import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}: SectionHeadingProps) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left'}
    >
      <div
        className={`inline-flex items-center gap-2 rounded-full border border-[#292B38] bg-[#151722]/80 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#35D6E8] font-mono-label ${
          isCenter ? 'mx-auto' : ''
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#35D6E8]" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>

      <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#F5F7FA] sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15]">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-[#A4A7B5] sm:text-[17px]">
          {subtitle}
        </p>
      )}

      <div
        className={`mt-5 h-[2px] w-12 rounded-full bg-gradient-to-r from-[#35D6E8] to-[#8B5CF6]/70 ${
          isCenter ? 'mx-auto' : ''
        }`}
        aria-hidden="true"
      />
    </motion.div>
  );
}
