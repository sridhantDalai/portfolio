import { motion } from 'framer-motion'

function ProjectCard({ title, icon, href, variants }) {
  return (
    <motion.article
      variants={variants}
      className="w-full"
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="group block w-full cursor-pointer overflow-hidden rounded-[1.85rem] bg-[#2f2f2f] transition-colors duration-300 ease-out"
      >
        <div className="flex min-h-[7.9rem] w-full overflow-hidden md:min-h-[13.6rem]">
          <div className="flex w-[31%] min-w-[31%] items-center justify-center bg-[#505050] px-4 transition-colors duration-300 ease-out group-hover:bg-[#474747]">
            <img
              src={icon}
              alt=""
              className="h-auto w-[clamp(2.7rem,4.2vw,4.9rem)] object-contain opacity-80"
            />
          </div>
          <div className="flex min-w-0 flex-1 items-center justify-center bg-[#2f2f2f] px-4 transition-colors duration-300 ease-out group-hover:bg-[#292929]">
            <h3 className="font-mono-brand text-center text-[clamp(1.2rem,2.4vw,3.4rem)] font-semibold leading-none tracking-[-0.05em] text-[#777777]">
              {title}
            </h3>
          </div>
        </div>
      </a>
    </motion.article>
  )
}

export default ProjectCard
