export const premiumEase = [0.22, 1, 0.36, 1]

export const pageShellVariants = {
  initial: {
    opacity: 0,
    y: 20,
    filter: 'blur(10px)',
  },
  animate: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.52,
      ease: premiumEase,
      when: 'beforeChildren',
      staggerChildren: 0.07,
      delayChildren: 0.04,
    },
  },
  exit: {
    opacity: 0,
    y: -14,
    filter: 'blur(10px)',
    transition: {
      duration: 0.34,
      ease: premiumEase,
      when: 'afterChildren',
      staggerChildren: 0.055,
      staggerDirection: -1,
    },
  },
}

export const sequenceVariants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
  exit: {
    transition: {
      staggerChildren: 0.055,
      staggerDirection: -1,
    },
  },
}

export const softItemVariants = {
  initial: {
    opacity: 0,
    y: 18,
    filter: 'blur(8px)',
  },
  animate: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.46,
      ease: premiumEase,
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    filter: 'blur(8px)',
    transition: {
      duration: 0.28,
      ease: premiumEase,
    },
  },
}

export const gentleRevealVariants = {
  initial: {
    opacity: 0,
    y: 16,
    filter: 'blur(10px)',
  },
  animate: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.6,
      ease: premiumEase,
    },
  },
  exit: {
    opacity: 0,
    y: -8,
    filter: 'blur(10px)',
    transition: {
      duration: 0.3,
      ease: premiumEase,
    },
  },
}

export const overlayVariants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { duration: 0.24, ease: premiumEase },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.2, ease: premiumEase },
  },
}

export const panelVariants = {
  initial: { opacity: 0, scale: 0.97, y: 14, filter: 'blur(8px)' },
  animate: {
    opacity: 1,
    scale: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.34,
      ease: premiumEase,
      when: 'beforeChildren',
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.97,
    y: 10,
    filter: 'blur(8px)',
    transition: {
      duration: 0.24,
      ease: premiumEase,
      when: 'afterChildren',
      staggerChildren: 0.05,
      staggerDirection: -1,
    },
  },
}
