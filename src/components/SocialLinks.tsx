/**
 * Facebook, Instagram, YouTube — brand @kartatun (URLs are conventions; adjust if handles differ).
 */
const SOCIAL = {
  facebook: "https://www.facebook.com/kartatun",
  instagram: "https://www.instagram.com/kartatun/",
  youtube: "https://www.youtube.com/@kartatun"
} as const;

interface SocialLinksProps {
  labels: { facebook: string; instagram: string; youtube: string };
}

export const SocialLinks = ({ labels }: SocialLinksProps) => {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <a
        href={SOCIAL.facebook}
        target="_blank"
        rel="noopener noreferrer"
        className="social-pill hover:bg-[#1877f2]/25"
        aria-label={labels.facebook}
      >
        <IconFacebook />
      </a>
      <a
        href={SOCIAL.instagram}
        target="_blank"
        rel="noopener noreferrer"
        className="social-pill hover:bg-[#e1306c]/20"
        aria-label={labels.instagram}
      >
        <IconInstagram />
      </a>
      <a
        href={SOCIAL.youtube}
        target="_blank"
        rel="noopener noreferrer"
        className="social-pill hover:bg-[#ff0000]/25"
        aria-label={labels.youtube}
      >
        <IconYoutube />
      </a>
    </div>
  );
};

const IconFacebook = () => (
  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M13.5 22v-9.5h3.2l.5-3.7h-3.7V7.1c0-1 .3-1.7 1.8-1.7H17V2.1C16.6 2 15.6 2 14.5 2c-2.7 0-4.6 1.6-4.6 4.6v2.6H6.5v3.7h3.4V22h3.6z" />
  </svg>
);

const IconInstagram = () => (
  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M7.5 2h9A5.5 5.5 0 0122 7.5v9A5.5 5.5 0 0116.5 22h-9A5.5 5.5 0 012 16.5v-9A5.5 5.5 0 017.5 2zm0 2A3.5 3.5 0 004 7.5v9A3.5 3.5 0 007.5 20h9a3.5 3.5 0 003.5-3.5v-9A3.5 3.5 0 0016.5 4h-9zM12 7a5 5 0 110 10 5 5 0 010-10zm6.5-.75a1.25 1.25 0 11-2.5 0 1.25 1.25 0 012.5 0zM12 9a3 3 0 100 6 3 3 0 000-6z" />
  </svg>
);

const IconYoutube = () => (
  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M21.8 8.2c.2 1 .2 3.1.2 3.8s0 2.8-.2 3.8c-.2 1.1-.8 2-1.9 2.3-1.7.5-8.6.5-8.6.5s-6.9 0-8.6-.5c-1.1-.3-1.7-1.2-1.9-2.3C1 14.8 1 12.7 1 12s0-2.8.2-3.8c.2-1.1.8-2 1.9-2.3 1.7-.5 8.6-.5 8.6-.5s6.9 0 8.6.5c1.1.3 1.7 1.2 1.9 2.3zM10 15.5V8.5l6 3.5-6 3.5z" />
  </svg>
);
