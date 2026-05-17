import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import desktopArt from '../assets/about main pc.png'
import mobileArt from '../assets/about main mobile.png'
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

const navItems = [
  { label: 'Portfolio', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
]

const aboutCopy =
  "Hi, I'm Sridhant Dalai, a developer passionate about web development since sixth grade. I study Electronics and Communication Engineering at National Institute of Technology Patna, although my real interests are coding, blockchain, and data science. Originally from Visakhapatnam, Andhra Pradesh, I currently live in Mumbai, constantly building and exploring technology."

function AboutPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <motion.main
      variants={pageShellVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="min-h-[100dvh] w-screen overflow-y-auto overflow-x-hidden bg-[#f3f3f3] text-[#333333] lg:h-screen lg:overflow-hidden"
    >
      <motion.section
        variants={sequenceVariants}
        className="hidden h-full w-full overflow-hidden lg:flex"
      >
        <motion.div
          variants={sequenceVariants}
          className="flex h-full min-w-0 basis-[46%] flex-col overflow-hidden bg-[#f3f3f3] px-[clamp(3.6rem,5.6vw,5.6rem)] pt-[clamp(3.6rem,6.8vh,5rem)] pb-[clamp(2.5rem,5vh,4rem)]"
        >
          <motion.div variants={softItemVariants} className="shrink-0 overflow-hidden">
            <NavigationMenu
              items={navItems}
              orientation="horizontal"
              className="max-w-[36rem]"
            />
          </motion.div>

          <motion.div variants={sequenceVariants} className="flex min-h-0 flex-1 flex-col justify-center overflow-hidden pt-[clamp(1.4rem,3vh,2.4rem)] pr-[clamp(1.25rem,2vw,2rem)]">
            <motion.div variants={softItemVariants} className="max-w-[35rem] overflow-hidden">
              <h1 className="font-display text-[clamp(5.25rem,6.2vw,7rem)] font-extrabold leading-[0.92] tracking-[-0.08em] text-[#333333]">
                About Me
              </h1>
            </motion.div>

            <motion.div variants={softItemVariants} className="mt-[clamp(2rem,4vh,3.1rem)] max-w-[34.5rem] overflow-hidden">
              <p className="font-display text-[clamp(1.55rem,1.88vw,2.35rem)] font-medium leading-[1.5] tracking-[-0.04em] text-[#5f5f5f]">
                {aboutCopy}
              </p>
            </motion.div>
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
        className="relative flex min-h-[100dvh] w-full flex-col overflow-visible px-0 pt-0 pb-0 lg:hidden"
      >
        <div className="relative flex min-h-[100dvh] w-full flex-col overflow-visible bg-[#f3f3f3] px-0">
          <motion.header
            variants={softItemVariants}
            className="relative z-20 flex flex-shrink-0 items-center justify-between gap-4 overflow-hidden px-[1.9rem] pt-[3rem]"
          >
            <h1 className="font-display shrink min-w-0 whitespace-nowrap text-[clamp(2.7rem,9.6vw,4rem)] font-extrabold leading-none tracking-[-0.06em] text-[#333333]">
              About Me
            </h1>
            <div className="shrink-0">
              <MobileMenuButton
                open={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((value) => !value)}
              />
            </div>
          </motion.header>

          <motion.div variants={sequenceVariants} className="flex flex-1 flex-col overflow-visible pb-10">
            <motion.div
              variants={gentleRevealVariants}
              className="mt-[2.35rem] w-full overflow-hidden"
            >
              <img
                src={mobileArt}
                alt="Portrait illustration of Sridhant"
                className="h-auto w-full object-cover object-center"
              />
            </motion.div>

            <motion.div
              variants={softItemVariants}
              className="flex-shrink-0 overflow-hidden px-[1.9rem] pt-[2.2rem]"
            >
              <p className="font-display text-[clamp(1.15rem,4.8vw,1.65rem)] font-medium leading-[1.56] tracking-[-0.03em] text-[#666666]">
                {aboutCopy}
              </p>
            </motion.div>
          </motion.div>
        </div>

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
                  <h1 className="font-display shrink min-w-0 whitespace-nowrap text-[clamp(2.7rem,9.6vw,4rem)] font-extrabold leading-none tracking-[-0.06em] text-[#333333]">
                    About Me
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
                    <NavigationMenu items={navItems} mobile mono />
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

export default AboutPage
