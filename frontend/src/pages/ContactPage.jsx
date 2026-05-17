import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import desktopArt from '../assets/contact main pc.png'
import mobileArt from '../assets/contact main mobile.png'
import githubIcon from '../assets/github.png'
import instagramIcon from '../assets/instagram.png'
import linkedInIcon from '../assets/ln.png'
import gmailIcon from '../assets/gmail.png'
import ContactCard from '../components/ContactCard'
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

const desktopNavItems = [
  { label: 'Portfolio', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Gallery', to: '/gallery' },
]

const mobileNavItems = [
  { label: 'Portfolio', to: '/' },
  { label: 'About Me', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Gallery', to: '/gallery' },
]

const socialItems = [
  {
    title: 'Github',
    icon: githubIcon,
    tall: true,
    link: 'https://github.com/sridhantDalai',
  },
  {
    title: 'Instagram',
    icon: instagramIcon,
    tall: true,
    link: 'https://instagram.com/sridhant_07z',
  },
  {
    title: 'Linked In',
    icon: linkedInIcon,
    tall: false,
    link: 'https://www.linkedin.com/in/sridhant-dalai-44738a376/',
  },
  {
    title: 'G-Mail',
    icon: gmailIcon,
    tall: false,
    link: 'mailto:sridhant.dev@gmail.com',
  },
]

const resumeButton = {
  title: 'View Resume',
  link: 'https://example.com/resume.pdf',
}

function ContactPage() {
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
          className="flex h-screen basis-[52%] flex-col overflow-hidden bg-[#f3f3f3] px-[clamp(3rem,5vw,4.8rem)] pt-[clamp(3.2rem,6vh,4.6rem)] pb-[clamp(2rem,4vh,3rem)]"
        >
          <motion.div variants={softItemVariants} className="shrink-0 overflow-hidden">
            <NavigationMenu
              items={desktopNavItems}
              orientation="horizontal"
              className="max-w-[38rem]"
            />
          </motion.div>

          <motion.div variants={sequenceVariants} className="flex min-h-0 flex-1 flex-col overflow-hidden pt-[clamp(1.8rem,3.8vh,2.8rem)]">
            <motion.div variants={softItemVariants} className="shrink-0 overflow-hidden">
              <h1 className="font-display text-[clamp(5rem,6vw,6.75rem)] font-extrabold leading-[0.93] tracking-[-0.08em] text-[#333333]">
                Contact Me
              </h1>
            </motion.div>

            <motion.div variants={sequenceVariants} className="mt-[clamp(1.2rem,2.8vh,2rem)] flex shrink-0 items-center justify-between gap-6 overflow-hidden">
              <p className="font-display text-[clamp(1.9rem,2vw,2.7rem)] font-medium leading-none tracking-[-0.04em] text-[#555555]">
                Know me more
              </p>

              <motion.button
                variants={softItemVariants}
                type="button"
                onClick={() => window.open(resumeButton.link, '_blank', 'noopener,noreferrer')}
                className="min-w-[17rem] rounded-full border-[5px] border-[#333333] bg-transparent px-8 py-[0.95rem] text-[clamp(1.35rem,1.5vw,2rem)] font-semibold leading-none tracking-[-0.04em] text-[#666666] transition-[background-color,color,border-color] duration-300 ease-out hover:bg-[#333333] hover:text-white"
              >
                {resumeButton.title}
              </motion.button>
            </motion.div>

            <motion.div variants={gentleRevealVariants} className="mt-[clamp(1.7rem,3.4vh,2.6rem)] flex min-h-0 flex-1 overflow-hidden rounded-[2.1rem]">
              <img
                src={desktopArt}
                alt="Contact illustration of Sridhant"
                className="h-full w-full object-cover object-center"
              />
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          variants={sequenceVariants}
          className="grid h-screen min-w-0 flex-1 grid-cols-2 grid-rows-[1fr_0.72fr_0.72fr] gap-5 overflow-hidden bg-[#f6f6f6] px-[clamp(1.8rem,2.7vw,2.8rem)] pt-[clamp(2.5rem,4.5vh,3.6rem)] pb-[clamp(2rem,3.6vh,2.8rem)]"
        >
          <ContactCard title={socialItems[0].title} icon={socialItems[0].icon} tall={socialItems[0].tall} href={socialItems[0].link} variants={softItemVariants} />
          <ContactCard title={socialItems[1].title} icon={socialItems[1].icon} tall={socialItems[1].tall} href={socialItems[1].link} variants={softItemVariants} />
          <div className="col-span-2">
            <ContactCard title={socialItems[2].title} icon={socialItems[2].icon} tall={socialItems[2].tall} href={socialItems[2].link} variants={softItemVariants} />
          </div>
          <div className="col-span-2">
            <ContactCard title={socialItems[3].title} icon={socialItems[3].icon} tall={socialItems[3].tall} href={socialItems[3].link} variants={softItemVariants} />
          </div>
        </motion.div>
      </section>

      <motion.section
        variants={sequenceVariants}
        className="relative flex min-h-[100dvh] w-full flex-col overflow-visible lg:hidden"
      >
        <div className="relative flex min-h-[100dvh] w-full flex-col overflow-visible bg-[#f3f3f3] px-[1.55rem] pt-[2.9rem] pb-8">
          <motion.header
            variants={softItemVariants}
            className="relative z-20 flex flex-shrink-0 items-center justify-between gap-4 overflow-hidden px-2"
          >
            <h1 className="font-display shrink min-w-0 whitespace-nowrap text-[clamp(2.8rem,9.7vw,4rem)] font-extrabold leading-none tracking-[-0.06em] text-[#333333]">
              Contact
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
            className="mt-[1.85rem] overflow-hidden rounded-[1.75rem]"
          >
            <img
              src={mobileArt}
              alt="Contact illustration of Sridhant"
              className="h-auto w-full object-cover object-center"
            />
          </motion.div>

          <motion.div variants={softItemVariants} className="mt-[2.2rem] overflow-hidden">
            <p className="font-display text-center text-[clamp(1.9rem,7vw,3rem)] font-medium leading-none tracking-[-0.04em] text-[#5a5a5a]">
              Know me more
            </p>
          </motion.div>

          <motion.button
            variants={softItemVariants}
            type="button"
            onClick={() => window.open(resumeButton.link, '_blank', 'noopener,noreferrer')}
            className="mx-auto mt-[1.45rem] w-[min(88vw,19rem)] rounded-full border-[4px] border-[#333333] bg-transparent px-8 py-[0.95rem] text-[clamp(1.25rem,5vw,1.8rem)] font-semibold leading-none tracking-[-0.04em] text-[#666666] transition-[background-color,color,border-color] duration-300 ease-out hover:bg-[#333333] hover:text-white"
          >
            {resumeButton.title}
          </motion.button>

          <motion.div variants={sequenceVariants} className="mt-[2.6rem] grid grid-cols-2 gap-4">
            <ContactCard title={socialItems[0].title} icon={socialItems[0].icon} tall={socialItems[0].tall} href={socialItems[0].link} variants={softItemVariants} />
            <ContactCard title={socialItems[1].title} icon={socialItems[1].icon} tall={socialItems[1].tall} href={socialItems[1].link} variants={softItemVariants} />
            <div className="col-span-2">
              <ContactCard title={socialItems[2].title} icon={socialItems[2].icon} tall={socialItems[2].tall} href={socialItems[2].link} variants={softItemVariants} />
            </div>
            <div className="col-span-2">
              <ContactCard title={socialItems[3].title} icon={socialItems[3].icon} tall={socialItems[3].tall} href={socialItems[3].link} variants={softItemVariants} />
            </div>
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
                    Contact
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

export default ContactPage
