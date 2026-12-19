"use client";

import { trackPhoneClick, trackWhatsAppClick } from "@/lib/traking";

export default function TrackedExternalLink({
  href,
  trackingType = "whatsapp",
  ctaLocation,
  meta = {},
  onClick,
  children,
  className,
  ...props
}) {
  const handleClick = (e) => {
    if (trackingType === "phone") {
      trackPhoneClick(ctaLocation, meta);
    } else if (trackingType === "whatsapp") {
      trackWhatsAppClick(ctaLocation, meta);
    }
    if (onClick) {
      onClick(e);
    }
  };

  return (
    <a href={href} onClick={handleClick} className={className} {...props}>
      {children}
    </a>
  );
}
