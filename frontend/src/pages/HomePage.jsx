import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import desktopArt from '../assets/pc main.png'
import mobileArt from '../assets/mobile maiin.png'
import BrandSignature from '../components/BrandSignature'
import {
  gentleRevealVariants,
  overlayVariants,
  pageShellVariants,
  panelVariants,
  sequenceVariants,
  softItemVariants,
} from '../lib/pageMotion'
import MobileMenuButton from '../components/MobileMenuButton'
import NavigationMenu from '../components/NavigationMenu'

const homeNavItems = [
  { label: 'About Me', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact Me', to: '/contact' },
]

const mobileNavItems = [
  { label: 'About Me', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
]

function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <motion.main
      variants={pageShellVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="h-screen w-screen overflow-hidden bg-[#f3f3f3] text-[#333333]"
    >
      <motion.section
        variants={sequenceVariants}
        className="hidden h-full w-full overflow-hidden lg:flex"
      >
        <motion.div
          variants={sequenceVariants}
          className="relative flex h-full min-w-0 basis-[43%] flex-col items-start justify-between overflow-hidden bg-[#f3f3f3] px-[clamp(3rem,6vw,6rem)] pt-[clamp(3rem,7vh,5.5rem)] pb-[clamp(2.25rem,5vh,4rem)]"
        >
          <motion.div variants={softItemVariants} className="shrink-0 overflow-hidden self-start">
            <h1 className="font-display whitespace-nowrap text-[clamp(4rem,5.2vw,6rem)] font-extrabold leading-[0.9] tracking-[-0.06em] text-[#333333]">
              PORTFOLIO
            </h1>
          </motion.div>

          <motion.div
            variants={softItemVariants}
            className="absolute inset-x-[clamp(3rem,6vw,6rem)] top-1/2 -translate-y-1/2 overflow-hidden"
          >
            <div className="w-full max-w-[34rem] overflow-hidden self-start">
              <NavigationMenu items={homeNavItems} />
            </div>
          </motion.div>

          <motion.div variants={softItemVariants} className="shrink-0 overflow-hidden self-start">
            <BrandSignature subtitleCentered />
          </motion.div>
        </motion.div>

        <motion.div
          variants={gentleRevealVariants}
          className="relative h-full min-w-0 flex-1 overflow-hidden"
        >
          <img
            src={desktopArt}
            alt="Portrait illustration of Sridhant"
            className="h-full w-full object-cover object-[58%_center]"
          />
        </motion.div>
      </motion.section>

      <motion.section
        variants={sequenceVariants}
        className="relative flex h-[100dvh] min-h-screen w-full flex-col justify-between overflow-hidden px-5 pt-[3.15rem] pb-6 lg:hidden"
      >
        <motion.header
          variants={softItemVariants}
          className="relative z-20 flex flex-shrink-0 items-center justify-between gap-4 overflow-hidden"
        >
          <h1 className="font-display shrink min-w-0 whitespace-nowrap text-[clamp(2.9rem,10vw,4rem)] font-extrabold leading-none tracking-[-0.06em] text-[#333333]">
            PORTFOLIO
          </h1>
          <div className="shrink-0">
            <MobileMenuButton
              open={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((value) => !value)}
            />
          </div>
        </motion.header>

        <motion.div variants={sequenceVariants} className="flex min-h-0 flex-1 flex-col justify-between overflow-hidden">
          <motion.div
            variants={gentleRevealVariants}
            className="flex min-h-0 flex-1 items-center justify-center overflow-hidden pt-[clamp(1.6rem,5.5dvh,3.25rem)]"
          >
            <div
              className="w-[min(88vw,420px)] max-h-[min(56dvh,33rem)] flex-shrink-0 overflow-hidden rounded-[1.85rem]"
              style={{ aspectRatio: '359 / 551' }}
            >
              <img
                src={mobileArt}
                alt="Portrait illustration of Sridhant"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </motion.div>

          <motion.div
            variants={softItemVariants}
            className="relative z-10 flex-shrink-0 overflow-hidden pb-4 pt-[clamp(1.8rem,4dvh,2.75rem)]"
          >
            <BrandSignature center compact />
          </motion.div>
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
              <div className="flex h-[100dvh] min-h-screen w-full flex-col overflow-hidden px-5 pt-[3.15rem] pb-6">
                <motion.div variants={sequenceVariants} className="flex flex-shrink-0 items-center justify-between gap-4 overflow-hidden">
                  <h1 className="font-display shrink min-w-0 whitespace-nowrap text-[clamp(2.9rem,10vw,4rem)] font-extrabold leading-none tracking-[-0.06em] text-[#333333]">
                    PORTFOLIO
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

export default HomePage
