import { ArrowUpRight, Mail, Phone, Send } from 'lucide-react';
import { profile } from '../data';

export default function SocialLinks() {
  const { email, github, linkedin, telegram, phone } = profile.contact;
  const cleanPhone = phone.trim();
  const cleanTelegram = telegram.trim();
  const cleanEmail = email.trim();

  const links = [
    {
      label: 'Telegram',
      url: cleanTelegram,
      external: true,
      icon: 'telegram' as const,
    },
    {
      label: cleanPhone || 'Phone',
      url: cleanPhone ? `tel:${cleanPhone.replace(/\s+/g, '')}` : '',
      external: false,
      icon: 'phone' as const,
    },
    {
      label: 'Email',
      url: cleanEmail ? `mailto:${cleanEmail}` : '',
      external: false,
      icon: 'email' as const,
    },
    {
      label: 'GitHub',
      url: github.trim(),
      external: true,
      icon: 'default' as const,
    },
    {
      label: 'LinkedIn',
      url: linkedin.trim(),
      external: true,
      icon: 'default' as const,
    },
  ];

  return (
    <div className="social-row">
      {links
        .filter(link => link.url)
        .map(link => (
          <a
            key={link.label}
            className="button secondary"
            href={link.url}
            target={link.external ? '_blank' : undefined}
            rel={link.external ? 'noreferrer' : undefined}
          >
            {link.icon === 'telegram' && <Send size={15} />}
            {link.icon === 'phone' && <Phone size={15} />}
            {link.icon === 'email' && <Mail size={15} />}
            {link.label}
            {link.external && <ArrowUpRight size={15} />}
          </a>
        ))}
    </div>
  );
}
