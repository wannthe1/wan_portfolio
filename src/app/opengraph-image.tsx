import { profile } from "@/data/portfolio";
import { ogSize, renderOg } from "@/lib/og";

export const alt = `${profile.name} — ${profile.headline}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({
    kicker: profile.availability,
    title: `${profile.name} (${profile.nickname})`,
    subtitle: profile.headline,
    tags: profile.focusAreas,
  });
}
