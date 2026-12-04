import React from "react";
import { useNavigate } from "react-router-dom";
import KilnWordmarkFooter from "@/components/ui/kiln-wordmark-footer";

const NAVIGATION = [
  [
    { label: "Home", href: "/" },
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
  ],
  [
    { label: "Contact", href: "/contact" },
    { label: "Flex Step", href: "https://www.behance.net/gallery/227307379/Flexstep-Sneaker-E-Commerce-Website-UIUX-Case-Study" },
    { label: "EcoGrid", href: "https://www.behance.net/gallery/241356631/Smart-Energy-Dashboard-UIUX-Case-Study" },
  ],
  [
    { label: "BeHeal", href: "https://www.behance.net/gallery/227465197/BeHeal-Health-Tracking-App-UXUI-Case-Study" },
    { label: "Careloop", href: "https://www.behance.net/gallery/259016385/Careloop-Healthcare-App-UIUX-Case-Study" },
    { label: "Buildr", href: "https://www.behance.net/gallery/249506489/Buildr-Startup-Exposure-Platform" },
  ],
];

const SOCIALS = [
  [
    { label: "LinkedIn", href: "https://linkedin.com/in/humanshu-araspure" },
    { label: "Behance", href: "https://www.behance.net/humansharaspur" },
  ],
  [
    { label: "Instagram", href: "https://instagram.com/humanshu.araspure" },
    { label: "GitHub", href: "https://github.com/araspureh-glitch" },
  ],
];

const LEGAL = [
  { label: "Email", href: "mailto:araspurehumanshu@gmail.com" },
  { label: "Work", href: "/work" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  const navigate = useNavigate();

  const handleLinkClick = (_label, href) => {
    if (!href || href === "#") return;
    if (href.startsWith("mailto:")) {
      window.location.href = href;
    } else if (/^https?:\/\//i.test(href)) {
      window.open(href, "_blank", "noopener,noreferrer");
    } else {
      navigate(href);
    }
  };

  return (
    <KilnWordmarkFooter
      brand="Humanshu"
      wordmark="humanshu"
      motto={["Designing", "with intent"]}
      address={[
        "araspurehumanshu@gmail.com",
        "↳ Based in India",
        "Open to work — 2026",
      ]}
      navigationTitle="Navigation"
      navigation={NAVIGATION}
      followTitle="Follow"
      socials={SOCIALS}
      year={new Date().getFullYear()}
      registry="UI/UX Architect & Product Designer — Design, Code & Motion"
      legal={LEGAL}
      backgroundImage="/footer-art-bg.jpg"
      tileOpacity={0}
      showLegalBar={false}
      surface="#ffffff"
      deep="#050505"
      ink="#f5f5f5"
      paper="#050505"
      fontSans='-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "SF Pro", "Plus Jakarta Sans", "Inter", system-ui, sans-serif'
      weight={0.92}
      defaultTile={0}
      onLinkClick={handleLinkClick}
      className="border-t border-white/10"
    />
  );
}
