import type { ReactNode } from "react";
import { Container } from "react-bootstrap";
import { FaGithub, FaLinkedin, FaCode } from "react-icons/fa";
import { socialLinks, type SocialLink } from "../data/social";
import { useLocale, useMessages } from "../hooks/useLocale";

const icons: Record<SocialLink["id"], ReactNode> = {
  devherohub: <FaCode aria-hidden="true" />,
  github: <FaGithub aria-hidden="true" />,
  linkedin: <FaLinkedin aria-hidden="true" />,
};

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const locale = useLocale();
  const { siteName } = useMessages();

  return (
    <footer className="footer-lavender">
      <Container fluid className="site-container footer-bar">
        <p className="footer-text footer-credit">Designed and Developed by Zhenrong Wu</p>
        <p className="footer-text footer-copyright">
          Copyright © {currentYear} {siteName}
        </p>
        <div className="footer-social">
          {socialLinks.map(({ id, url, label }) => (
            <a
              key={id}
              href={url[locale]}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label[locale]}
              className="social-icon-link hover-pop"
              title={label[locale]}
            >
              {icons[id]}
            </a>
          ))}
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
