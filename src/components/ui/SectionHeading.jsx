import Reveal from './Reveal.jsx'

export default function SectionHeading({ title, subtitle, className = 'max-w-[680px]' }) {
  return (
    <Reveal className={`mx-auto text-center ${className}`}>
      <h2 className="text-[28px] leading-[1.2] font-bold tracking-[-0.015em] text-balance md:text-4xl">{title}</h2>
      <p className="mt-3.5 text-base leading-[1.6] text-muted md:text-lg">{subtitle}</p>
    </Reveal>
  )
}
