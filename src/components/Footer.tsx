import { useLanguage } from '@/contexts/LanguageContext';
import { Facebook, Twitter, Instagram, Linkedin, Youtube } from 'lucide-react';

const Footer = () => {
  const { t } = useLanguage();

  const socialLinks = [
    { icon: Facebook, href: 'https://www.facebook.com/share/17mSvQNVdb/', label: 'Facebook' },
    { icon: Twitter, href: 'https://x.com/AljamalSalma', label: 'Twitter' },
    { icon: Instagram, href: 'https://www.instagram.com/salma_aljamal?igsh=YjNxMjl0aDlpbWJi', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Youtube, href: 'https://youtu.be/0gQ2vyMQW7c?si=A5JZu-DcYG3mVjff', label: 'YouTube' },
  ];

  return (
    <footer className="mt-auto border-t border-border/40 bg-card pattern-bg">
      <div className="container px-4 py-12">
        <div className="flex flex-col items-center gap-8">
          {/* Logo */}
          <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-gold">
            <span className="text-3xl font-bold text-primary-foreground">S</span>
          </div>

          {/* Social Media */}
          <div className="flex flex-col items-center gap-4">
            <p className="text-muted-foreground font-semibold">{t('footer.social')}</p>
            <div className="flex gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full bg-secondary/20 hover:bg-secondary transition-all duration-300 flex items-center justify-center hover:scale-110 hover:shadow-gold"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center text-sm text-muted-foreground border-t border-border/40 pt-6 w-full">
            <p>© {new Date().getFullYear()} - {t('footer.rights')}</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
