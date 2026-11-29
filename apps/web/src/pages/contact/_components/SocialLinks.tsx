// Style
import "./SocialLinks.css";
// Components
import { buttonClass } from "@/components";
// Utils
import type { SocialLink } from "@/types";

type SocialLinksProps = {
  links: ReadonlyArray<SocialLink>;
};

export function SocialLinks({ links }: SocialLinksProps) {
  return (
    <ul className="social-links">
      {links.map((link) => (
        <li key={link.key}>
          <a
            className={buttonClass({ variant: "secondary", size: "sm" })}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
