import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'

const variants = {
  lime: 'bg-brand-lime text-brand-dark font-bold hover:shadow-[0_8px_24px_-6px_rgb(126_217_87/0.75)]',
  dark: 'bg-brand-dark text-white font-semibold hover:bg-brand-hover hover:shadow-float',
  outline: 'border-[1.5px] border-brand-dark text-brand-dark font-semibold hover:bg-brand-soft',
}

export default function Button({ href, variant = 'dark', whatsapp = false, className = '', children, ...props }) {
  const Tag = href ? motion.a : motion.button
  const external = href?.startsWith('http')
  return (
    <Tag
      href={href}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      {...(!href && { type: 'button' })}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={`inline-flex min-h-12 cursor-pointer items-center justify-center gap-2.5 rounded-full px-6 py-3 text-center text-base transition-[background-color,box-shadow] ${variants[variant]} ${className}`}
      {...props}
    >
      {whatsapp && <FaWhatsapp aria-hidden="true" className="size-5 shrink-0" />}
      {children}
    </Tag>
  )
}
