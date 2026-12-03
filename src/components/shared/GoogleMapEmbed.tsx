import React from "react";

interface GoogleMapEmbedProps {
  query: string;
  title: string;
  className?: string;
}

export function GoogleMapEmbed({
  query,
  title,
  className = "w-full h-[320px] sm:h-[380px] rounded-xl border border-black/10",
}: GoogleMapEmbedProps) {
  const src = `https://maps.google.com/maps?q=${encodeURIComponent(
    query
  )}&t=&z=12&ie=UTF8&iwloc=&output=embed`;

  return (
    <iframe
      title={title}
      src={src}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className={className}
      allowFullScreen
    />
  );
}
