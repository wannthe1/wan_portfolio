"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// three.js is heavy; load it only on the client and only when the card is about to be seen.
const Lanyard = dynamic(() => import("@/components/lanyard/Lanyard"), { ssr: false });

/**
 * The hanging ID card in the About intro (React Bits Lanyard). It mounts once the scroll-expand
 * frame ([data-nav-reveal]) is mostly open, so the card's drop-in plays as the intro appears.
 */
export function IntroLanyard({ className = "" }: { className?: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (show) return;
    const check = () => {
      const root = document.querySelector<HTMLElement>("[data-nav-reveal]");
      const track = root?.firstElementChild;
      // No frame to open (phones skip the expand): show the card straight away.
      if (!root || !track || window.innerWidth < (Number(root.dataset.staticBelow) || 0)) return setShow(true);
      const distance = Number(root.dataset.navReveal) || 1;
      if (-track.getBoundingClientRect().top >= window.innerHeight * distance * 0.75) setShow(true);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [show]);

  return (
    <div className={className}>
      {show && (
        <Lanyard
          frontImage="/lanyard/card-front.svg"
          backImage="/lanyard/card-back.svg"
          strapImage="/lanyard/strap.svg"
          cardColor="#212121"
          finish="glossy"
          metal="silver"
          size={0.52}
          strapLength={0.32}
          breeze={0.4}
        />
      )}
    </div>
  );
}
