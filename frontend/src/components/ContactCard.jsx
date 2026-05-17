import { motion } from 'framer-motion'

function ContactCard({ title, icon, tall = false, href, variants }) {
  return (
    <motion.article
      variants={variants}
      className="w-full"
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={[
          'flex w-full cursor-pointer overflow-hidden rounded-[1.9rem] bg-[#252323] transition-colors duration-300 ease-out hover:bg-[#1f1d1d]',
          tall
            ? 'min-h-[clamp(11.5rem,17vw,18rem)] flex-col items-center justify-center gap-5 p-6'
            : 'min-h-[7.8rem] items-center gap-8 px-8 py-6 md:min-h-[10.8rem] md:px-12',
        ].join(' ')}
      >
        <img
          src={icon}
          alt=""
          className={[
            'h-auto object-contain opacity-80',
            tall ? 'w-[clamp(4.2rem,6vw,6.6rem)]' : 'w-[clamp(3.8rem,5vw,5.8rem)]',
          ].join(' ')}
        />
        <h3
          className={[
            'font-display text-[#b6b6b6]',
            tall
              ? 'text-center text-[clamp(1.6rem,2.1vw,2.8rem)] font-medium leading-none tracking-[-0.04em]'
              : 'text-[clamp(1.8rem,2.2vw,3rem)] font-medium leading-none tracking-[-0.04em]',
          ].join(' ')}
        >
          {title}
        </h3>
      </a>
    </motion.article>
  )
}

export default ContactCard
