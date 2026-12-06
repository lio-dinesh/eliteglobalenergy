import {
  Award,
  Battery,
  ClipboardList,
  Droplets,
  Factory,
  HardHat,
  Headset,
  House,
  IndianRupee,
  Leaf,
  Lightbulb,
  Package,
  ShieldCheck,
  Smile,
  SolarPanel,
  Sun,
  Users,
  UtilityPole,
  Wind,
  Wrench,
  Zap,
  type LucideProps,
} from "lucide-react";
import { site } from "@/lib/site";

const map = {
  "solar-panel": SolarPanel,
  zap: Zap,
  leaf: Leaf,
  battery: Battery,
  sun: Sun,
  wrench: Wrench,
  factory: Factory,
  house: House,
  smile: Smile,
  award: Award,
  shield: ShieldCheck,
  headset: Headset,
  "utility-pole": UtilityPole,
  users: Users,
  "hard-hat": HardHat,
  package: Package,
  droplets: Droplets,
  wind: Wind,
  lightbulb: Lightbulb,
  clipboard: ClipboardList,
  rupee: IndianRupee,
};

export type IconKey = keyof typeof map;

export function Icon({ name, ...props }: { name: IconKey } & LucideProps) {
  const C = map[name];
  return <C strokeWidth={1.75} {...props} />;
}

/* Brand icons (lucide no longer ships these) */
type SvgProps = React.SVGProps<SVGSVGElement>;
const base = { width: 16, height: 16, viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": true } as const;

export const FacebookIcon = (p: SvgProps) => (
  <svg {...base} {...p}>
    <path d="M14 8.5V6.8c0-.8.5-1 .9-1H17V2.2L14.1 2C10.9 2 10 4.3 10 6v2.5H7.5V12H10v10h4V12h2.7l.4-3.5H14Z" />
  </svg>
);
export const XIcon = (p: SvgProps) => (
  <svg {...base} {...p}>
    <path d="M17.8 2.5h3.3l-7.2 8.2 8.5 10.8h-6.6l-5.2-6.7-6 6.7H1.3l7.7-8.8L.9 2.5h6.8l4.7 6.1 5.4-6.1Zm-1.2 17h1.8L7.1 4.3H5.2l11.4 15.2Z" />
  </svg>
);
export const LinkedinIcon = (p: SvgProps) => (
  <svg {...base} {...p}>
    <path d="M6.9 21H2.8V8.9h4.1V21ZM4.9 7.2a2.4 2.4 0 1 1 0-4.8 2.4 2.4 0 0 1 0 4.8ZM21.2 21h-4.1v-5.9c0-1.4 0-3.2-2-3.2s-2.2 1.5-2.2 3.1v6h-4V8.9h3.9v1.7h.1c.5-1 1.9-2 3.8-2 4.1 0 4.9 2.7 4.9 6.2V21Z" />
  </svg>
);
export const InstagramIcon = (p: SvgProps) => (
  <svg {...base} {...p}>
    <path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4Zm5.2-9.6a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4ZM21.9 7c-.1-1.6-.4-3-1.6-4.2C19 1.6 17.6 1.2 16 1.1 14.4 1 9.6 1 8 1.1 6.4 1.2 5 1.5 3.8 2.7 2.6 3.9 2.2 5.4 2.1 7 2 8.6 2 15.4 2.1 17c.1 1.6.4 3 1.7 4.2C5 22.4 6.4 22.8 8 22.9c1.6.1 6.4.1 8 0 1.6-.1 3-.4 4.2-1.7 1.2-1.2 1.6-2.6 1.7-4.2.1-1.6.1-8.4 0-10Zm-2.1 12.6a3.3 3.3 0 0 1-1.8 1.8c-1.3.5-4.3.4-5.7.4s-4.4.1-5.7-.4a3.3 3.3 0 0 1-1.8-1.8c-.5-1.3-.4-4.3-.4-5.6s-.1-4.4.4-5.7A3.3 3.3 0 0 1 6.6 6.4C7.8 5.9 10.8 6 12 6s4.4-.1 5.7.4a3.3 3.3 0 0 1 1.8 1.8c.5 1.3.4 4.4.4 5.7s.1 4.4-.4 5.6Z" />
  </svg>
);

export const WhatsAppIcon = (p: SvgProps) => (
  <svg {...base} viewBox="0 0 32 32" {...p}>
    <path d="M16.04 3C8.86 3 3.02 8.83 3.02 16c0 2.3.6 4.54 1.75 6.52L3 29l6.66-1.74A13 13 0 0 0 16.04 29C23.2 29 29.04 23.17 29.04 16S23.2 3 16.04 3Zm0 23.8c-2.02 0-4-.54-5.72-1.57l-.41-.24-3.95 1.03 1.05-3.85-.27-.4A10.76 10.76 0 0 1 5.24 16c0-5.95 4.85-10.8 10.8-10.8 5.96 0 10.8 4.85 10.8 10.8 0 5.96-4.84 10.8-10.8 10.8Zm5.92-8.09c-.32-.16-1.92-.95-2.22-1.06-.3-.11-.51-.16-.73.16-.21.32-.84 1.06-1.03 1.27-.19.22-.38.24-.7.08-.33-.16-1.38-.5-2.62-1.6-.97-.87-1.62-1.93-1.81-2.26-.19-.32-.02-.5.14-.66.15-.14.33-.38.49-.57.16-.19.21-.32.32-.54.11-.21.06-.4-.02-.57-.08-.16-.73-1.75-1-2.4-.26-.63-.53-.54-.73-.55h-.62c-.21 0-.57.08-.86.4-.3.32-1.13 1.1-1.13 2.7 0 1.58 1.16 3.12 1.32 3.33.16.22 2.28 3.48 5.53 4.88.77.33 1.37.53 1.84.68.78.25 1.48.21 2.04.13.62-.09 1.92-.79 2.19-1.55.27-.76.27-1.41.19-1.55-.08-.13-.3-.21-.62-.37Z" />
  </svg>
);

export function SocialLinks({ className = "social" }: { className?: string }) {
  const s = site.social;
  return (
    <ul className={className}>
      <li><a href={s.instagram} className="social__ig" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><InstagramIcon width={18} height={18} /></a></li>
      <li><a href={s.facebook} className="social__fb" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FacebookIcon width={19} height={19} /></a></li>
    </ul>
  );
}

/** App-style tile icons (rounded square with gradient + white glyph), like the Mail / Phone apps. */
export const MailAppIcon = (p: SvgProps) => (
  <svg viewBox="0 0 60 60" aria-hidden="true" {...p}>
    <defs>
      <linearGradient id="mailAppBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#4FB3FF" />
        <stop offset="1" stopColor="#1167E8" />
      </linearGradient>
    </defs>
    <rect width="60" height="60" rx="14" fill="url(#mailAppBg)" />
    <rect x="12" y="18" width="36" height="25" rx="4" fill="#fff" />
    <path d="M13.5 20.5 30 33l16.5-12.5" fill="none" stroke="#1E7BF0" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="m14 41 11.5-10M46 41 34.5 31" fill="none" stroke="#C9DDF7" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export const PhoneAppIcon = (p: SvgProps) => (
  <svg viewBox="0 0 60 60" aria-hidden="true" {...p}>
    <defs>
      <linearGradient id="phoneAppBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#6CF283" />
        <stop offset="1" stopColor="#14B83A" />
      </linearGradient>
    </defs>
    <rect width="60" height="60" rx="14" fill="url(#phoneAppBg)" />
    {/* classic handset */}
    <path
      fill="#fff"
      d="M23.2 14.6c1.1-.4 2.3.1 2.9 1.1l3 5.2c.6 1 .4 2.3-.5 3.1l-2.6 2.2c1.5 3.4 4.2 6.2 7.7 7.8l2.2-2.6c.8-.9 2.1-1.1 3.1-.5l5.2 3c1 .6 1.5 1.8 1.1 2.9l-1.2 3.4c-.6 1.6-2.1 2.6-3.8 2.5-12.3-.9-22.2-10.8-23.1-23.1-.1-1.7.9-3.2 2.5-3.8l3.5-1.2Z"
    />
  </svg>
);

/** App-style map tile: soft street map with a red location pin (generic Maps-app look). */
export const MapAppIcon = (p: SvgProps) => (
  <svg viewBox="0 0 60 60" aria-hidden="true" {...p}>
    <defs>
      <clipPath id="mapAppClip"><rect width="60" height="60" rx="14" /></clipPath>
      <linearGradient id="mapAppPin" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#FF6B5E" />
        <stop offset="1" stopColor="#E0281B" />
      </linearGradient>
    </defs>
    <g clipPath="url(#mapAppClip)">
      <rect width="60" height="60" fill="#E9F5E4" />
      {/* park + water */}
      <path d="M0 0h22l-8 18H0Z" fill="#BFE6B0" />
      <path d="M60 38v22H34c4-9 13-17 26-22Z" fill="#A9D8F5" />
      {/* roads */}
      <path d="M-4 40 64 14" stroke="#fff" strokeWidth="7" />
      <path d="M-4 40 64 14" stroke="#F8D66B" strokeWidth="2.4" />
      <path d="M20 -4 34 64" stroke="#fff" strokeWidth="5" />
      <path d="M44 -4 50 30" stroke="#fff" strokeWidth="3.5" />
    </g>
    {/* pin */}
    <path
      d="M30 11c-6.4 0-11.5 5-11.5 11.3 0 8.3 9.6 18.4 10.6 19.4.5.5 1.3.5 1.8 0 1-1 10.6-11.1 10.6-19.4C41.5 16 36.4 11 30 11Z"
      fill="url(#mapAppPin)"
      stroke="#fff"
      strokeWidth="1.6"
    />
    <circle cx="30" cy="22.4" r="4.4" fill="#fff" />
    <ellipse cx="30" cy="46" rx="5" ry="1.6" fill="#000" opacity=".18" />
  </svg>
);

/* ───────── Full-colour app-style tiles for the "Why choose us" feature cards ───────── */

/** Glossy lightning bolt on a deep-blue tile (End-to-End Execution) */
export const BoltAppIcon = (p: SvgProps) => (
  <svg viewBox="0 0 60 60" aria-hidden="true" {...p}>
    <defs>
      <linearGradient id="boltAppBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#2F6BFF" />
        <stop offset="1" stopColor="#0A2A8C" />
      </linearGradient>
      <linearGradient id="boltAppBolt" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#FFF27A" />
        <stop offset=".55" stopColor="#FFC81E" />
        <stop offset="1" stopColor="#FF9A00" />
      </linearGradient>
    </defs>
    <rect width="60" height="60" rx="14" fill="url(#boltAppBg)" />
    <ellipse cx="30" cy="10" rx="24" ry="9" fill="#fff" opacity=".12" />
    <path d="M34.5 7 15 33.5h12.2L23.6 53 45 25.2H32.4L34.5 7Z" fill="#B86A00" opacity=".35" transform="translate(1.2 1.6)" />
    <path d="M34.5 7 15 33.5h12.2L23.6 53 45 25.2H32.4L34.5 7Z" fill="url(#boltAppBolt)" stroke="#FFF7C2" strokeWidth="1.2" strokeLinejoin="round" />
    <path d="M33 11.5 19.5 30.5h6" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity=".7" />
  </svg>
);

/** Silver-rimmed shield with a green tick on a green tile (Engineering Excellence) */
export const ShieldAppIcon = (p: SvgProps) => (
  <svg viewBox="0 0 60 60" aria-hidden="true" {...p}>
    <defs>
      <linearGradient id="shieldAppBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#5FE07A" />
        <stop offset="1" stopColor="#14A33A" />
      </linearGradient>
      <linearGradient id="shieldAppRim" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#FFFFFF" />
        <stop offset="1" stopColor="#C9D3DE" />
      </linearGradient>
      <linearGradient id="shieldAppFace" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#1C4FD8" />
        <stop offset="1" stopColor="#0B2878" />
      </linearGradient>
    </defs>
    <rect width="60" height="60" rx="14" fill="url(#shieldAppBg)" />
    <path d="M30 8.5 46 14v13.2c0 10.6-7 18.2-16 22.3-9-4.1-16-11.7-16-22.3V14l16-5.5Z" fill="#0B5E24" opacity=".3" transform="translate(0 1.8)" />
    <path d="M30 8.5 46 14v13.2c0 10.6-7 18.2-16 22.3-9-4.1-16-11.7-16-22.3V14l16-5.5Z" fill="url(#shieldAppRim)" />
    <path d="M30 12.6 42.4 16.9v10.3c0 8.4-5.4 14.6-12.4 18.1-7-3.5-12.4-9.7-12.4-18.1V16.9L30 12.6Z" fill="url(#shieldAppFace)" />
    <path d="M30 12.6v32.7c-7-3.5-12.4-9.7-12.4-18.1V16.9L30 12.6Z" fill="#fff" opacity=".1" />
    <path d="m23.2 28.4 4.8 4.8 9.2-9.6" fill="none" stroke="#3BE061" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Gold medal on red ribbons, on a warm tile (Certified Quality / award) */
export const MedalAppIcon = (p: SvgProps) => (
  <svg viewBox="0 0 60 60" aria-hidden="true" {...p}>
    <defs>
      <linearGradient id="medalAppBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#FFF4DA" />
        <stop offset="1" stopColor="#FFDFA0" />
      </linearGradient>
      <radialGradient id="medalAppGold" cx=".35" cy=".3" r=".8">
        <stop offset="0" stopColor="#FFF3A6" />
        <stop offset=".45" stopColor="#FFC93C" />
        <stop offset="1" stopColor="#D98A00" />
      </radialGradient>
    </defs>
    <rect width="60" height="60" rx="14" fill="url(#medalAppBg)" />
    {/* ribbons */}
    <path d="M19 6h9l6 17h-9L19 6Z" fill="#E5322D" />
    <path d="M41 6h-9l-6 17h9l6-17Z" fill="#1E5BEF" />
    <path d="M23.5 6h2.4l6 17h-2.4l-6-17Z" fill="#fff" opacity=".55" />
    <path d="M36.5 6h-2.4l-6 17h2.4l6-17Z" fill="#fff" opacity=".55" />
    {/* medal */}
    <circle cx="30" cy="36.5" r="15" fill="#A86400" opacity=".3" transform="translate(0 1.5)" />
    <circle cx="30" cy="36.5" r="15" fill="url(#medalAppGold)" stroke="#C47A00" strokeWidth="1.2" />
    <circle cx="30" cy="36.5" r="10.6" fill="none" stroke="#B87200" strokeWidth="1.4" opacity=".7" />
    <path d="m30 29.2 2.2 4.5 4.9.7-3.55 3.45.84 4.9L30 40.4l-4.39 2.35.84-4.9-3.55-3.45 4.9-.7L30 29.2Z" fill="#fff" stroke="#E0A000" strokeWidth=".8" strokeLinejoin="round" />
    <path d="M20 31a12 12 0 0 1 8-7" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" opacity=".75" />
  </svg>
);

/** Headset with mic on a teal tile (24/7 Support) */
export const HeadsetAppIcon = (p: SvgProps) => (
  <svg viewBox="0 0 60 60" aria-hidden="true" {...p}>
    <defs>
      <linearGradient id="headsetAppBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#3FD5E0" />
        <stop offset="1" stopColor="#0B8FB8" />
      </linearGradient>
      <linearGradient id="headsetAppCup" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3A4660" />
        <stop offset="1" stopColor="#141B2D" />
      </linearGradient>
    </defs>
    <rect width="60" height="60" rx="14" fill="url(#headsetAppBg)" />
    {/* band */}
    <path d="M13.5 33V29a16.5 16.5 0 0 1 33 0v4" fill="none" stroke="#0A5D78" strokeWidth="5" strokeLinecap="round" opacity=".35" transform="translate(0 1.5)" />
    <path d="M13.5 33V29a16.5 16.5 0 0 1 33 0v4" fill="none" stroke="#F4F7FB" strokeWidth="4.2" strokeLinecap="round" />
    {/* ear cups */}
    <rect x="9" y="28" width="11" height="17" rx="5" fill="url(#headsetAppCup)" />
    <rect x="40" y="28" width="11" height="17" rx="5" fill="url(#headsetAppCup)" />
    <rect x="15.5" y="30" width="4" height="13" rx="2" fill="#2FBF4F" />
    <rect x="40.5" y="30" width="4" height="13" rx="2" fill="#2FBF4F" />
    {/* mic boom */}
    <path d="M14.5 44.5c0 4.5 4.5 6.5 10.5 6.5" fill="none" stroke="#F4F7FB" strokeWidth="2.4" strokeLinecap="round" />
    <rect x="24" y="48" width="9" height="5.6" rx="2.8" fill="url(#headsetAppCup)" />
    <path d="M18 31.5c1-1.2 2-1.6 3-1.6" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" opacity=".45" />
  </svg>
);

export const featureAppIcons = {
  zap: BoltAppIcon,
  shield: ShieldAppIcon,
  award: MedalAppIcon,
  headset: HeadsetAppIcon,
} as const;

/* ───────── Full-colour round badges for the stats band ───────── */

/** Happy face (Happy Customers) */
export const SmileBadgeIcon = (p: SvgProps) => (
  <svg viewBox="0 0 60 60" aria-hidden="true" {...p}>
    <defs>
      <linearGradient id="smileBadgeBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#FFFFFF" />
        <stop offset="1" stopColor="#E3ECF5" />
      </linearGradient>
      <radialGradient id="smileBadgeFace" cx=".38" cy=".32" r=".75">
        <stop offset="0" stopColor="#FFF07A" />
        <stop offset=".55" stopColor="#FFCC33" />
        <stop offset="1" stopColor="#F59E0B" />
      </radialGradient>
    </defs>
    <circle cx="30" cy="30" r="30" fill="url(#smileBadgeBg)" />
    <circle cx="30" cy="31.5" r="18" fill="#B87400" opacity=".22" />
    <circle cx="30" cy="30" r="18" fill="url(#smileBadgeFace)" />
    <ellipse cx="24.2" cy="26" rx="2.3" ry="3.1" fill="#5B3A0A" />
    <ellipse cx="35.8" cy="26" rx="2.3" ry="3.1" fill="#5B3A0A" />
    <circle cx="24.8" cy="24.9" r=".8" fill="#fff" />
    <circle cx="36.4" cy="24.9" r=".8" fill="#fff" />
    <ellipse cx="19.5" cy="33" rx="3" ry="1.8" fill="#FF7A59" opacity=".5" />
    <ellipse cx="40.5" cy="33" rx="3" ry="1.8" fill="#FF7A59" opacity=".5" />
    <path d="M21.5 33.5c2.2 4.4 5.2 6.4 8.5 6.4s6.3-2 8.5-6.4c-2.6 1-5.4 1.5-8.5 1.5s-5.9-.5-8.5-1.5Z" fill="#5B3A0A" />
    <path d="M24.6 37.2c1.6 1.6 3.4 2.4 5.4 2.4s3.8-.8 5.4-2.4c-1.6-.8-3.5-1.1-5.4-1.1s-3.8.3-5.4 1.1Z" fill="#FF5A6E" />
    <path d="M18.5 22.5a13 13 0 0 1 7-7" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" opacity=".7" />
  </svg>
);

/** Gold medal (Customer Satisfaction) */
export const MedalBadgeIcon = (p: SvgProps) => (
  <svg viewBox="0 0 60 60" aria-hidden="true" {...p}>
    <defs>
      <linearGradient id="medalBadgeBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#FFFFFF" />
        <stop offset="1" stopColor="#E3ECF5" />
      </linearGradient>
      <radialGradient id="medalBadgeGold" cx=".35" cy=".3" r=".8">
        <stop offset="0" stopColor="#FFF3A6" />
        <stop offset=".45" stopColor="#FFC93C" />
        <stop offset="1" stopColor="#D98A00" />
      </radialGradient>
    </defs>
    <circle cx="30" cy="30" r="30" fill="url(#medalBadgeBg)" />
    <path d="M21 9h8l5 15h-8L21 9Z" fill="#E5322D" />
    <path d="M39 9h-8l-5 15h8l5-15Z" fill="#1E5BEF" />
    <path d="M25 9h2l5 15h-2L25 9Z" fill="#fff" opacity=".55" />
    <path d="M35 9h-2l-5 15h2l5-15Z" fill="#fff" opacity=".55" />
    <circle cx="30" cy="37.5" r="13" fill="#A86400" opacity=".25" />
    <circle cx="30" cy="36" r="13" fill="url(#medalBadgeGold)" stroke="#C47A00" strokeWidth="1.1" />
    <circle cx="30" cy="36" r="9.2" fill="none" stroke="#B87200" strokeWidth="1.2" opacity=".7" />
    <path d="m30 29.8 1.9 3.9 4.3.6-3.1 3 .73 4.25L30 39.5l-3.83 2.05.73-4.25-3.1-3 4.3-.6L30 29.8Z" fill="#fff" stroke="#E0A000" strokeWidth=".7" strokeLinejoin="round" />
  </svg>
);

/** Solar panel under a shining sun (Renewable Energy Services) */
export const SolarBadgeIcon = (p: SvgProps) => (
  <svg viewBox="0 0 60 60" aria-hidden="true" {...p}>
    <defs>
      <linearGradient id="solarBadgeBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#FFFFFF" />
        <stop offset="1" stopColor="#E3ECF5" />
      </linearGradient>
      <radialGradient id="solarBadgeSun" cx=".4" cy=".35" r=".7">
        <stop offset="0" stopColor="#FFF7A0" />
        <stop offset="1" stopColor="#FFB000" />
      </radialGradient>
      <linearGradient id="solarBadgeCell" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#3B7BFF" />
        <stop offset="1" stopColor="#0B2D8A" />
      </linearGradient>
    </defs>
    <circle cx="30" cy="30" r="30" fill="url(#solarBadgeBg)" />
    {/* sun */}
    <g stroke="#FFB000" strokeWidth="2" strokeLinecap="round">
      <path d="M40 7.5v3M40 25.5v3M29.5 18h3M47.5 18h3M32.6 10.6l2.1 2.1M45.3 23.3l2.1 2.1M32.6 25.4l2.1-2.1M45.3 12.7l2.1-2.1" />
    </g>
    <circle cx="40" cy="18" r="5.6" fill="url(#solarBadgeSun)" />
    {/* panel */}
    <path d="M14 30h28l5 13H9l5-13Z" fill="#0A1F5C" opacity=".25" transform="translate(0 1.6)" />
    <path d="M14 30h28l5 13H9l5-13Z" fill="url(#solarBadgeCell)" stroke="#D6E2F0" strokeWidth="1.4" strokeLinejoin="round" />
    <path d="M23.3 30 21 43M32.7 30 35 43M11.5 36.5h33" stroke="#D6E2F0" strokeWidth="1.1" />
    <path d="M15.2 31.4h6.6l-.8 4H13.7l1.5-4Z" fill="#fff" opacity=".35" />
    {/* stand */}
    <path d="M28 43v6M22 49.5h12" stroke="#8A97A8" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export const statBadgeIcons = {
  smile: SmileBadgeIcon,
  award: MedalBadgeIcon,
  "solar-panel": SolarBadgeIcon,
} as const;

/** App-style office tile: glass tower block under a blue sky (Head Office) */
export const OfficeAppIcon = (p: SvgProps) => (
  <svg viewBox="0 0 60 60" aria-hidden="true" {...p}>
    <defs>
      <linearGradient id="officeAppBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#FFB547" />
        <stop offset="1" stopColor="#F57C00" />
      </linearGradient>
      <linearGradient id="officeAppGlass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#7FC4FF" />
        <stop offset="1" stopColor="#1E5BEF" />
      </linearGradient>
    </defs>
    <rect width="60" height="60" rx="14" fill="url(#officeAppBg)" />
    {/* main tower */}
    <path d="M17 14.5 33 10v38H17V14.5Z" fill="#fff" />
    <path d="M33 10v38h-2.2V10.6L33 10Z" fill="#DCE5F0" />
    <g fill="url(#officeAppGlass)">
      <rect x="20" y="17" width="4" height="4" rx=".8" /><rect x="26" y="15.6" width="4" height="4" rx=".8" />
      <rect x="20" y="23.5" width="4" height="4" rx=".8" /><rect x="26" y="23.5" width="4" height="4" rx=".8" />
      <rect x="20" y="30" width="4" height="4" rx=".8" /><rect x="26" y="30" width="4" height="4" rx=".8" />
      <rect x="20" y="36.5" width="4" height="4" rx=".8" /><rect x="26" y="36.5" width="4" height="4" rx=".8" />
    </g>
    {/* side wing */}
    <path d="M33 24h11v24H33V24Z" fill="#EEF3F9" />
    <g fill="url(#officeAppGlass)">
      <rect x="35.5" y="27" width="6" height="3.4" rx=".8" />
      <rect x="35.5" y="32.6" width="6" height="3.4" rx=".8" />
      <rect x="35.5" y="38.2" width="6" height="3.4" rx=".8" />
    </g>
    {/* door + ground */}
    <rect x="22.5" y="42.5" width="5" height="5.5" rx="1" fill="#0A2A8C" />
    <rect x="11" y="47.5" width="38" height="3" rx="1.5" fill="#fff" opacity=".85" />
  </svg>
);
