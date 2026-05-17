import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'

function MobileMenuButton({ open, onClick }) {
  return (
    <button
      type="button"
      aria-label={open ? 'Close menu' : 'Open menu'}
      aria-expanded={open}
      onClick={onClick}
      className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full text-[#5f5f5f]"
    >
      <AnimatePresence mode="wait" initial={false}>
        {open ? (
          <motion.span
            key="close"
            initial={{ opacity: 0, rotate: -70, scale: 0.7 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 70, scale: 0.7 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="absolute"
          >
            <X size={40} strokeWidth={3.2} absoluteStrokeWidth />
          </motion.span>
        ) : (
          <motion.span
            key="menu"
            initial={{ opacity: 0, rotate: 70, scale: 0.7 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: -70, scale: 0.7 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="absolute"
          >
            <Menu size={40} strokeWidth={3.2} absoluteStrokeWidth />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  )
}

export default MobileMenuButton
