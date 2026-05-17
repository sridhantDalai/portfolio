import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  overlayVariants,
  pageShellVariants,
  panelVariants,
  sequenceVariants,
  softItemVariants,
} from '../lib/pageMotion'
import MobileMenuButton from '../components/MobileMenuButton'
import NavigationMenu from '../components/NavigationMenu'

const desktopNavItems = [
  { label: 'Portfolio', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/contact' },
]

const mobileNavItems = [
  { label: 'Portfolio', to: '/' },
  { label: 'About Me', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/contact' },
]

function GalleryPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <motion.main
      variants={pageShellVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="h-[100dvh] w-screen overflow-hidden bg-[#f3f3f3] text-[#333333]"
    >
      <motion.section
        variants={sequenceVariants}
        className="hidden h-full w-full overflow-hidden lg:flex lg:flex-col"
      >
        <div className="flex items-start justify-between px-[clamp(3rem,5vw,4.8rem)] pt-[clamp(3.1rem,5.8vh,4.4rem)]">
          <motion.div variants={softItemVariants} className="overflow-hidden">
            <NavigationMenu
              items={desktopNavItems}
              orientation="horizontal"
              className="max-w-[38rem]"
            />
          </motion.div>

          <motion.div
            variants={sequenceVariants}
            className="max-w-[20rem] overflow-hidden pt-[0.1rem] text-left"
          >
            <motion.h1 variants={softItemVariants} className="font-display text-[clamp(5rem,6vw,6.9rem)] font-extrabold leading-[0.9] tracking-[-0.08em] text-[#333333]">
              Gallery
            </motion.h1>
            <motion.p variants={softItemVariants} className="mt-6 pl-[1.7rem] text-[clamp(1.2rem,1.28vw,1.55rem)] font-medium leading-[1.4] tracking-[-0.03em] text-[#666666]">
              I love traveling, exploring new places, discovering cultures, and
              adventures.
            </motion.p>
          </motion.div>
        </div>

        <motion.div
          variants={softItemVariants}
          className="flex min-h-0 flex-1 items-center justify-center overflow-visible px-16 pb-[7.5vh] pt-[3vh]"
        >
          <div className="overflow-visible px-4 pb-8 pt-2 text-center">
            <p className="font-script text-[clamp(6.2rem,9vw,10.2rem)] leading-[1.12] tracking-[0] text-black">
              Not Available
            </p>
            <p className="font-script -mt-[0.2rem] text-[clamp(6.1rem,8.7vw,9.9rem)] leading-[1.12] tracking-[0] text-black">
              right now
            </p>
          </div>
        </motion.div>
      </motion.section>

      <motion.section
        variants={sequenceVariants}
        className="relative flex h-[100dvh] w-full flex-col overflow-hidden lg:hidden"
      >
        <motion.header
          variants={softItemVariants}
          className="relative z-20 flex flex-shrink-0 items-center justify-between gap-4 overflow-hidden px-[2.1rem] pt-[3rem]"
        >
          <h1 className="font-display shrink min-w-0 whitespace-nowrap text-[clamp(2.8rem,9.7vw,4rem)] font-extrabold leading-none tracking-[-0.06em] text-[#333333]">
            Gallery
          </h1>
          <div className="shrink-0">
            <MobileMenuButton
              open={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((value) => !value)}
            />
          </div>
        </motion.header>

        <motion.div
          variants={softItemVariants}
          className="flex min-h-0 flex-1 items-center justify-center overflow-visible px-5 pb-8 pt-2"
        >
          <div className="flex h-full w-full items-center justify-center overflow-visible">
            <div className="flex max-h-[72dvh] w-full max-w-[20rem] items-center justify-center overflow-visible">
              <div className="origin-center rotate-90 overflow-visible px-4 pb-8 pt-5 text-center">
                <p className="font-script whitespace-nowrap text-[clamp(4rem,12vw,5.35rem)] leading-[1.14] text-black">
                  Not Available
                </p>
                <p className="font-script -mt-[0.1rem] whitespace-nowrap text-[clamp(4rem,12vw,5.35rem)] leading-[1.14] text-black">
                  right now
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <AnimatePresence>
          {mobileMenuOpen ? (
            <motion.div
              key="menu-overlay"
              variants={overlayVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="fixed inset-0 z-30 overflow-hidden bg-[#f3f3f3]"
            >
              <div className="flex h-[100dvh] min-h-screen w-full flex-col overflow-hidden px-[1.9rem] pt-[3rem] pb-6">
                <motion.div variants={sequenceVariants} className="flex flex-shrink-0 items-center justify-between gap-4 overflow-hidden">
                  <h1 className="font-display shrink min-w-0 whitespace-nowrap text-[clamp(2.8rem,9.7vw,4rem)] font-extrabold leading-none tracking-[-0.06em] text-[#333333]">
                    Gallery
                  </h1>
                  <div className="shrink-0">
                    <MobileMenuButton
                      open={mobileMenuOpen}
                      onClick={() => setMobileMenuOpen(false)}
                    />
                  </div>
                </motion.div>

                <div className="flex min-h-0 flex-1 overflow-hidden pt-[clamp(1.8rem,5.8dvh,3.1rem)]">
                  <motion.div
                    variants={panelVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="flex h-full w-full overflow-hidden rounded-[2rem] bg-[#dddddd] px-8 pt-14 pb-12"
                  >
                    <NavigationMenu items={mobileNavItems} mobile mono />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </motion.section>
    </motion.main>
  )
}

export default GalleryPage
