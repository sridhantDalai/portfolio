import { motion } from 'framer-motion'

function AppPreloader({ progress = 0 }) {
  return (
    <motion.main
      initial={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
      animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
      exit={{
        opacity: 0,
        filter: 'blur(14px)',
        scale: 1.015,
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
      }}
      className="fixed inset-0 z-[100] flex h-[100dvh] w-screen items-center justify-center overflow-hidden bg-[#f3f3f3] px-6"
    >
      <div className="flex w-full max-w-[26rem] flex-col items-center justify-center overflow-hidden">
        <motion.p
          initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
          animate={{
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
          }}
          className="font-mono-brand text-center text-[clamp(2.8rem,7vw,4.6rem)] font-semibold leading-none tracking-[-0.08em] text-[#333333]"
        >
          {'{SRIDHANT}'}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{
            opacity: 1,
            y: 0,
            transition: { delay: 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
          }}
          className="mt-4 text-center text-[0.95rem] font-medium tracking-[0.18em] text-[#7b7b7b] uppercase"
        >
          Loading Portfolio
        </motion.p>

        <div className="mt-8 h-[3px] w-full overflow-hidden rounded-full bg-[#d8d8d8]">
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: `${Math.max(progress, 6)}%` }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="h-full rounded-full bg-[#333333]"
          />
        </div>
      </div>
    </motion.main>
  )
}

export default AppPreloader
