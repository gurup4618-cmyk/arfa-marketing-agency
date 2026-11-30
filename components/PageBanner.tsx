import type { ReactNode } from "react";
import Image from "next/image";
import Reveal from "@/components/Reveal";

type PageBannerProps = {
  variant: "services" | "about" | "work" | "clients" | "pricing" | "blog" | "contact";
  eyebrow: string;
  title: ReactNode;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  meta?: string;
  action?: ReactNode;
  disclosure?: string;
};

export default function PageBanner({ variant, eyebrow, title, description, image, imageAlt, imagePosition = "center", meta, action, disclosure }: PageBannerProps) {
  return <header className={`page-banner page-banner-${variant}`}>
    <Image className="page-banner-image" src={image} alt={imageAlt} fill priority sizes="(max-width: 760px) 92vw, 42vw" style={{ objectPosition: imagePosition }} />
    <div className="page-banner-overlay" />
    <div className="page-banner-inner">
      <Reveal className="page-banner-copy">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="page-banner-description">{description}</p>
        {(meta || action) && <div className="page-banner-meta">{meta && <span>{meta}</span>}{action}</div>}
      </Reveal>
      <span className="page-banner-index" aria-hidden="true">ARFA / {variant.toUpperCase()}</span>
    </div>
    {disclosure && <span className="page-banner-disclosure">{disclosure}</span>}
  </header>;
}
