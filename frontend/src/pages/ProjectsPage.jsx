import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import desktopArt from '../assets/projects main pc.png'
import mobileArt from '../assets/projects main mobile.png'
import githubLogo from '../assets/github projects.png'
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
import ProjectCard from '../components/ProjectCard'

const desktopNavItems = [
  { label: 'Portfolio', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
]

const mobileNavItems = [
  { label: 'Portfolio', to: '/' },
  { label: 'About Me', to: '/about' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
]

const projectItems = [
  {
    title: 'Tatva 2026',
    link: 'https://github.com/anurag3407/Tatva-Official-site',
  },
  {
    title: 'Expresso',
    link: 'https://example.com',
  },
  {
    title: 'NGL Clone',
    link: 'https://github.com/sridhantDalai/ngl',
  },
  {
    title: 'Google drive clone',
    link: 'https://github.com/sridhantDalai/flashVault',
  },
  {
    title: 'personal portfolio',
    link: 'https://github.com/sridhantDalai/portfolio',
  },
]

function ProjectsPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <motion.main
      variants={pageShellVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="min-h-[100dvh] w-screen overflow-y-auto overflow-x-hidden bg-[#f3f3f3] text-[#333333] lg:h-screen lg:overflow-hidden"
    >
      <section className="hidden h-screen w-screen overflow-hidden lg:flex">
        <motion.div
          variants={sequenceVariants}
          className="h-screen basis-[46%] overflow-hidden bg-[#f3f3f3]"
        >
          <div className="sticky top-0 flex h-screen flex-col overflow-hidden px-[clamp(3.6rem,5.6vw,5.6rem)] pt-[clamp(3.6rem,6.8vh,5rem)] pb-[clamp(2.4rem,4.6vh,3.8rem)]">
            <motion.div variants={softItemVariants} className="shrink-0 overflow-hidden">
              <NavigationMenu
                items={desktopNavItems}
                orientation="horizontal"
                className="max-w-[36rem]"
              />
            </motion.div>

            <motion.div variants={sequenceVariants} className="flex min-h-0 flex-1 flex-col overflow-hidden pt-[clamp(2rem,5vh,3.2rem)]">
              <motion.div variants={softItemVariants} className="shrink-0 overflow-hidden">
                <h1 className="font-display text-[clamp(5rem,6.1vw,6.95rem)] font-extrabold leading-[0.92] tracking-[-0.08em] text-[#333333]">
                  Projects
                </h1>
              </motion.div>

              <motion.div variants={gentleRevealVariants} className="mt-[clamp(2rem,4.2vh,3rem)] flex min-h-0 flex-1 overflow-hidden">
                <div className="w-full overflow-hidden rounded-[2.25rem]">
                  <img
                    src={desktopArt}
                    alt="Projects illustration of Sridhant"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          variants={sequenceVariants}
          className="flex h-screen min-w-0 flex-1 flex-col overflow-y-auto overflow-x-hidden bg-[#f6f6f6] px-[clamp(3rem,4.3vw,4.6rem)] pt-[clamp(3.1rem,5.2vh,4.4rem)] pb-[clamp(2.2rem,4vh,3.2rem)]"
        >
          <motion.div variants={sequenceVariants} className="flex flex-shrink-0 items-start justify-between gap-6 overflow-hidden">
            <h2 className="font-display text-[clamp(4.5rem,5.5vw,6.25rem)] font-extrabold leading-[0.95] tracking-[-0.07em] text-[#333333]">
              Recent
            </h2>
            <motion.button
              variants={softItemVariants}
              type="button"
              className="min-w-[20rem] rounded-full border-[6px] border-[#333333] bg-transparent px-10 py-[1.15rem] text-[clamp(1.7rem,2vw,2.5rem)] font-semibold leading-none tracking-[-0.04em] text-[#333333] transition-[background-color,color,border-color] duration-300 ease-out hover:bg-[#333333] hover:text-white"
            >
              Dashboard
            </motion.button>
          </motion.div>

          <motion.div variants={sequenceVariants} className="mt-[clamp(2.2rem,4vh,3.25rem)] flex flex-col gap-[clamp(2rem,3vh,2.8rem)] pb-2">
            {projectItems.map((project) => (
              <ProjectCard
                key={project.title}
                title={project.title}
                href={project.link}
                icon={githubLogo}
                variants={softItemVariants}
              />
            ))}
          </motion.div>
        </motion.div>
      </section>

      <motion.section
        variants={sequenceVariants}
        className="relative flex min-h-[100dvh] w-full flex-col overflow-visible lg:hidden"
      >
        <div className="relative flex min-h-[100dvh] w-full flex-col overflow-visible bg-[#f3f3f3] px-[1.7rem] pt-[2.9rem] pb-8">
          <motion.header
            variants={softItemVariants}
            className="relative z-20 flex flex-shrink-0 items-center justify-between gap-4 overflow-hidden"
          >
            <h1 className="font-display shrink min-w-0 whitespace-nowrap text-[clamp(2.8rem,9.7vw,4rem)] font-extrabold leading-none tracking-[-0.06em] text-[#333333]">
              Projects
            </h1>
            <div className="shrink-0">
              <MobileMenuButton
                open={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((value) => !value)}
              />
            </div>
          </motion.header>

          <motion.div
            variants={gentleRevealVariants}
            className="mt-[1.75rem] overflow-hidden rounded-[1.8rem]"
          >
            <img
              src={mobileArt}
              alt="Projects illustration of Sridhant"
              className="h-auto w-full object-cover object-center"
            />
          </motion.div>

          <motion.button
            variants={softItemVariants}
            whileHover={{ scale: 1.01, filter: 'brightness(1.03)' }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            type="button"
            className="mt-[1.7rem] w-full rounded-full border-[4px] border-[#333333] bg-transparent px-6 py-[0.95rem] text-[clamp(1.2rem,5vw,1.8rem)] font-semibold leading-none tracking-[-0.04em] text-[#333333]"
          >
            Dashboard
          </motion.button>

          <motion.div variants={softItemVariants} className="mt-[1.8rem] overflow-hidden">
            <h2 className="font-display text-[clamp(2.3rem,8vw,3.5rem)] font-extrabold leading-none tracking-[-0.06em] text-[#4b4b4b]">
              Recent
            </h2>
          </motion.div>

          <motion.div variants={sequenceVariants} className="mt-[1.55rem] flex flex-col gap-4 pb-2">
            {projectItems.map((project) => (
              <ProjectCard
                key={project.title}
                title={project.title}
                href={project.link}
                icon={githubLogo}
                variants={softItemVariants}
              />
            ))}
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
                  <h1 className="font-display shrink min-w-0 whitespace-nowrap text-[clamp(2.8rem,9.7vw,4rem)] font-extrabold leading-none tracking-[-0.06em] text-[#333333]">
                    Projects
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

export default ProjectsPage
