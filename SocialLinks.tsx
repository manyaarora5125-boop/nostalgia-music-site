const links = [
  {
    label: "Instagram",
    href: "#",
    path: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5Zm0 2A2.5 2.5 0 1 0 14.5 12 2.5 2.5 0 0 0 12 9.5ZM17.8 6a1 1 0 1 1-1 1 1 1 0 0 1 1-1Z",
  },
  {
    label: "YouTube",
    href: "#",
    path: "M21.6 7.2a2.8 2.8 0 0 0-2-2C17.9 4.7 12 4.7 12 4.7s-5.9 0-7.6.5a2.8 2.8 0 0 0-2 2A29.4 29.4 0 0 0 2 12a29.4 29.4 0 0 0 .4 4.8 2.8 2.8 0 0 0 2 2c1.7.5 7.6.5 7.6.5s5.9 0 7.6-.5a2.8 2.8 0 0 0 2-2A29.4 29.4 0 0 0 22 12a29.4 29.4 0 0 0-.4-4.8ZM10 15.3V8.7L15.8 12Z",
  },
  {
    label: "Spotify",
    href: "#",
    path: "M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm4.4 14.4a.7.7 0 0 1-1 .2c-2.6-1.6-5.9-2-9.8-1a.7.7 0 1 1-.4-1.4c4.2-1 7.9-.6 10.9 1.2a.7.7 0 0 1 .3 1Zm1.2-2.8a.9.9 0 0 1-1.2.3c-3-1.9-7.5-2.4-11-1.3a.9.9 0 1 1-.5-1.7c4-1.2 8.9-.6 12.4 1.5a.9.9 0 0 1 .3 1.2Zm.1-2.9C14.4 8.6 9 8.4 5.9 9.4a1 1 0 1 1-.6-2c3.6-1.1 9.5-.9 13.3 1.4a1 1 0 1 1-1 1.9Z",
  },
];

export default function SocialLinks() {
  return (
    <div className="flex items-center gap-3">
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          aria-label={link.label}
          target="_blank"
          rel="noopener noreferrer"
          className="text-cream/70 transition-colors hover:text-gold"
        >
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d={link.path} />
          </svg>
        </a>
      ))}
    </div>
  );
}
