import Image, { StaticImageData } from "next/image";
import styles from "./TeacheraHomeSemantic.module.css";

type SectionFrameProps = {
  id: string;
  image: StaticImageData;
  imageAlt: string;
  title: string;
  subtitle?: string;
  body: string;
  ctaLabel?: string;
  ctaHref?: string;
};

export default function SectionFrame({
  id,
  image,
  imageAlt,
  title,
  subtitle,
  body,
  ctaLabel,
  ctaHref,
}: SectionFrameProps) {
  return (
    <section id={id} className={styles.section} aria-labelledby={`${id}-title`}>
      <figure className={styles.mediaWrap}>
        <Image
          src={image}
          alt={imageAlt}
          className={styles.media}
          sizes="(max-width: 1440px) 100vw, 1440px"
          priority={id === "home-1"}
        />
      </figure>
      <div className={styles.copy}>
        <h2 id={`${id}-title`} className={styles.title}>
          {title}
        </h2>
        {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
        <p className={styles.body}>{body}</p>
        {ctaLabel && ctaHref ? (
          <a href={ctaHref} className={styles.cta}>
            {ctaLabel}
          </a>
        ) : null}
      </div>
    </section>
  );
}
