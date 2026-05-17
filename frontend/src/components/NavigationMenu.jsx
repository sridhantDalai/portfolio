import { motion } from 'framer-motion'
import { NavLink } from 'react-router-dom'
import { premiumEase, sequenceVariants, softItemVariants } from '../lib/pageMotion'

const itemMotion = {
  rest: { x: 0, opacity: 0.92 },
  hover: { x: 10, opacity: 1 },
}

function NavigationMenu({
  items,
  mobile = false,
  orientation = 'vertical',
  mono = false,
  className = '',
}) {
  const isHorizontal = orientation === 'horizontal'
  const LinkTag = ({ item, children, className: linkClassName, motionProps }) => {
    if (item.to) {
      return (
        <motion.div {...motionProps}>
          <NavLink to={item.to} className={linkClassName}>
            {children}
          </NavLink>
        </motion.div>
      )
    }

    return (
      <motion.a href={item.href} {...motionProps} className={linkClassName}>
        {children}
      </motion.a>
    )
  }

  return (
    <nav
      aria-label="Primary navigation"
      className={[
        'w-full overflow-hidden',
        mobile || isHorizontal ? '' : 'self-start',
        className,
      ].join(' ')}
    >
      <motion.ul
        variants={sequenceVariants}
        className={[
          'm-0 list-none p-0',
          mobile
            ? 'flex h-full flex-col justify-between'
            : isHorizontal
              ? 'flex flex-row items-center gap-[clamp(2.1rem,3.2vw,4rem)]'
              : 'flex flex-col items-start gap-[clamp(1.8rem,3.4vh,3.25rem)]',
        ].join(' ')}
      >
        {items.map((item) => (
          <motion.li
            key={item.label}
            variants={softItemVariants}
            className={mobile ? 'w-full' : ''}
          >
            <LinkTag
              item={item}
              motionProps={{
                variants: mobile ? undefined : itemMotion,
                initial: mobile ? undefined : 'rest',
                whileHover: mobile ? undefined : 'hover',
                animate: mobile ? undefined : 'rest',
                transition: { duration: 0.26, ease: premiumEase },
              }}
              className={[
                'block whitespace-nowrap text-[#707070]',
                mobile
                  ? `${mono ? 'font-mono-brand' : ''} text-center text-[clamp(3rem,12vw,4.6rem)] font-semibold leading-none tracking-[-0.06em]`
                  : isHorizontal
                    ? 'text-[clamp(1.2rem,1.35vw,1.65rem)] font-medium leading-none tracking-[-0.03em]'
                    : 'text-[clamp(2.5rem,3.2vw,4rem)] font-medium leading-none tracking-[-0.055em]',
              ].join(' ')}
            >
              {item.label}
            </LinkTag>
          </motion.li>
        ))}
      </motion.ul>
    </nav>
  )
}

export default NavigationMenu
