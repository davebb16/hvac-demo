/**
 * Darkened photo behind hero sections. Pass a WebP `src` (and optional
 * smaller `srcSm` for phones). Without a photo the navy surface shows a
 * subtle grid pattern instead.
 */
interface HeroBackdropProps {
  src?: string
  srcSm?: string
  alt?: string
}

export function HeroBackdrop({ src, srcSm, alt = '' }: HeroBackdropProps) {
  if (!src) {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_70%_30%,black,transparent_75%)]"
      />
    )
  }
  return (
    <div className="absolute inset-0 -z-10" aria-hidden={alt ? undefined : true}>
      <picture>
        {srcSm && <source media="(max-width: 767px)" srcSet={srcSm} />}
        <img
          src={src}
          alt={alt}
          fetchPriority="high"
          decoding="async"
          className="size-full object-cover object-[70%_center]"
        />
      </picture>
      {/* Darken: heavier on the left where the headline sits, and from the bottom on mobile */}
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/85 to-navy/60 lg:bg-gradient-to-r lg:from-navy lg:via-navy/85 lg:to-navy/45" />
    </div>
  )
}
