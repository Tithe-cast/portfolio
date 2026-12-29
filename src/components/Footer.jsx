'use client';

import Link from 'next/link';
import { ArrowUp, MapPin } from 'lucide-react';

const socialLinks = [
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/syeda-sima/',
    icon: 'https://skillicons.dev/icons?i=linkedin',
  },
  {
    name: 'GitHub',
    url: 'https://github.com/Tithe-cast',
    icon: 'https://skillicons.dev/icons?i=github',
  },
  {
    name: 'WhatsApp',
    url: 'https://wa.me/8801798401376?text=Hello%20Syeda,%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect.',
    icon: 'https://cdn.simpleicons.org/whatsapp/25D366',
  },
  // Add Facebook here when you have your profile URL
];

const quickLinks = [
  { name: 'Home', href: '/#home' },
  { name: 'About', href: '/#about' },
  { name: 'Video Resume', href: '/#video-resume' },
  { name: 'Skills', href: '/#skills' },
  { name: 'Projects', href: '/#projects' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/#contact' },
];

const headingClass =
  'font-label-caps bg-gradient-to-r from-indigo-400 to-teal-400 bg-clip-text text-transparent mb-6 uppercase tracking-widest text-[10px] font-bold';

export default function Footer() {
  return (
    <footer className="w-full mt-20 pb-12 border-t border-white/5 bg-transparent relative">
      <button
        type="button"
        aria-label="Scroll to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="absolute -top-10 left-1/2 -translate-x-1/2 p-4 glass-card rounded-full text-white hover:text-teal-400 transition-all duration-300 hover:-translate-y-2 group border border-white/10 bg-gradient-to-br from-indigo-600/20 to-teal-400/20 backdrop-blur-xl shadow-lg shadow-indigo-500/10"
      >
        <ArrowUp size={24} className="group-hover:animate-bounce text-teal-400" />
      </button>

      <div className="flex flex-col md:flex-row justify-between items-start px-8 md:px-12 max-w-7xl mx-auto gap-12 py-16">
        <div className="md:w-1/3">
          <h3 className="font-extrabold text-2xl tracking-[0.1em] uppercase mb-4">
            <span className="bg-gradient-to-r from-indigo-400 to-teal-400 bg-clip-text text-transparent">
              Syeda Sima
            </span>
          </h3>
          <p className="text-muted text-body-md leading-relaxed">
            Crafting high-performance digital solutions with technical mastery
            and creative vision. Building the future of the web, one pixel at a
            time.
          </p>
          <div className="flex items-center gap-3 mt-6 font-body-md">
            <MapPin size={18} className="text-teal-400" />
            <span className="text-indigo-400/80">Dhaka, Bangladesh</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-12 md:w-1/2">
          <div>
            <h4 className={headingClass}>Quick Navigation</h4>
            <ul className="space-y-3 font-body-md text-muted">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="hover:text-teal-400 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className={headingClass}>Digital Presence</h4>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-10 h-10 rounded-xl glass-card flex items-center justify-center border border-white/5 hover:border-teal-400/50 transition-all overflow-hidden bg-white/5 hover:bg-gradient-to-br hover:from-indigo-600/10 hover:to-teal-400/10"
                >
                  <img
                    src={social.icon}
                    alt={social.name}
                    className="w-5 h-5 opacity-70 group-hover:opacity-100 transition-opacity"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="relative px-8 md:px-12 max-w-7xl mx-auto">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent"></div>
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-12">
          <p className="font-label-caps text-[10px] md:text-xs tracking-tight text-muted/60">
            © 2026 <span className="text-indigo-400/60">Syeda Sima</span>. Built with Precision.
          </p>
          <div className="flex gap-4 md:gap-6">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label-caps text-[10px] md:text-xs text-muted/50 hover:text-teal-400 transition-colors"
              >
                {social.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}