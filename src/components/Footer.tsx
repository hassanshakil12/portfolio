import React from "react";
import { Github, Linkedin, Mail } from "lucide-react";

const socials = [
  { label: "GitHub", href: "https://github.com/hassanshakil12/", icon: Github },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/muhammad-hassan-44157b1ba/",
    icon: Linkedin,
  },
  { label: "Email", href: "mailto:hassanshakil12@gmail.com", icon: Mail },
];

const Footer = () => {
  return (
    <>
      <footer className="footer section-wrap">
        <a className="brand" href="#home">
          <span className="brand-mark">
            H<span>.</span>
          </span>
          <span className="brand-name">MUHAMMAD HASSAN</span>
        </a>
        <span className="footer-copy">
          © {new Date().getFullYear()} MUHAMMAD HASSAN. BUILT WITH INTENTION.
        </span>
        <div className="social-links">
          {socials.map(({ label, href, icon: Icon }) => (
            <a
              href={href}
              aria-label={label}
              title={label}
              key={label}
              target={label === "Email" ? undefined : "_blank"}
              rel="noreferrer"
            >
              <Icon size={17} />
            </a>
          ))}
        </div>
      </footer>
    </>
  );
};

export default Footer;
