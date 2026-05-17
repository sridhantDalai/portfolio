const BrandSignature = ({
  center = false,
  compact = false,
  subtitleCentered = false,
}) => {
  return (
    <div
      className={[
        'min-w-0 overflow-hidden',
        center ? 'text-center' : 'text-left',
      ].join(' ')}
    >
      <p
        className={[
          'font-mono-brand whitespace-nowrap tracking-[-0.08em] text-[#333333]',
          compact
            ? 'text-[clamp(2.65rem,9vw,4.2rem)] font-[600] leading-[0.95]'
            : 'text-[clamp(3.75rem,4.9vw,5.8rem)] font-[600] leading-[0.92]',
        ].join(' ')}
      >
        {'{SRIDHANT}'}
      </p>
      <p
        className={[
          'font-display text-[#707070]',
          subtitleCentered ? 'mx-auto text-center' : '',
          compact
            ? 'mt-2 text-[clamp(1.05rem,4.8vw,1.65rem)] font-semibold leading-none tracking-[-0.03em]'
            : 'mt-4 text-[clamp(1.6rem,2vw,2.4rem)] font-medium leading-none tracking-[-0.03em]',
        ].join(' ')}
      >
        vibe coder
      </p>
    </div>
  )
}

export default BrandSignature
