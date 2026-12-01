import React, { useState } from 'react';
import { Mail, Phone, Github, Linkedin, Instagram, Globe, Copy, Check, ExternalLink, Send, Leaf, FileText } from 'lucide-react';
import { motion } from 'framer-motion';
import { profileData } from '../data/profile';

interface ContactProps {
  onOpenResume: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onOpenResume }) => {
  const [copiedItem, setCopiedItem] = useState<string | null>(null);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedItem(label);
    setTimeout(() => setCopiedItem(null), 2000);
  };

  const contactMethods = [
    {
      label: 'Email',
      value: profileData.contact.email,
      href: `mailto:${profileData.contact.email}`,
      icon: <Mail className="w-5 h-5 text-[#c4f83e]" />,
      actionLabel: 'Send Email',
      canCopy: true,
    },
    {
      label: 'Phone',
      value: profileData.contact.phone,
      href: `tel:${profileData.contact.phone}`,
      icon: <Phone className="w-5 h-5 text-emerald-400" />,
      actionLabel: 'Call Directly',
      canCopy: true,
    },
    {
      label: 'GitHub',
      value: 'github.com/hyprpranav',
      href: profileData.contact.github,
      icon: <Github className="w-5 h-5 text-white" />,
      actionLabel: 'Explore Code',
      canCopy: false,
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/harish-pranav-s-030756364',
      href: profileData.contact.linkedin,
      icon: <Linkedin className="w-5 h-5 text-[#c4f83e]" />,
      actionLabel: 'Connect',
      canCopy: false,
    },
    {
      label: 'Instagram',
      value: '@p_r_a_n_a_v.kvg',
      href: profileData.contact.instagram,
      icon: <Instagram className="w-5 h-5 text-emerald-400" />,
      actionLabel: 'Follow',
      canCopy: false,
    },
    {
      label: 'Previous Portfolio',
      value: 'hyprpanav.vercel.app',
      href: profileData.contact.existingPortfolio,
      icon: <Globe className="w-5 h-5 text-[#c4f83e]" />,
      actionLabel: 'Visit Archive',
      canCopy: false,
    },
  ];

  return (
    <section id="contact" className="relative py-28 overflow-hidden">
      {/* Peaceful Sunlit Forest Clearing Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 85% 65% at 50% 80%, rgba(196, 248, 62, 0.11) 0%, rgba(16, 185, 129, 0.07) 42%, transparent 80%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-14 pb-6 border-b border-[#c4f83e]/15"
        >
          <div>
            <span className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-[0.22em] text-[#c4f83e] font-semibold mb-2">
              <Leaf className="w-3.5 h-3.5" />
              <span>07 // Peaceful Clearing &middot; Let&apos;s Connect</span>
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
              Start a <span className="text-[#c4f83e] italic">Conversation</span>
            </h2>
            <p className="mt-2 text-[#c5dccb]/85 text-sm sm:text-base max-w-xl">
              Open to internships, embedded IoT collaborations, hardware prototyping, and engineering discussions.
            </p>
          </div>
          <div className="mt-4 md:mt-0 font-mono text-xs text-[#9fc1a9] bg-[#0a2213]/85 border border-[#c4f83e]/25 px-4 py-2 rounded-full self-start md:self-auto">
            {profileData.location}
          </div>
        </motion.div>

        {/* Contact Methods Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {contactMethods.map((method) => (
            <div
              key={method.label}
              className="forest-glass forest-glass-hover rounded-2xl p-6 flex flex-col justify-between hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl bg-[#0e2818] border border-[#c4f83e]/25 flex items-center justify-center">
                    {method.icon}
                  </div>
                  <span className="text-[11px] font-mono text-[#9fc1a9] uppercase font-semibold tracking-wider">
                    {method.label}
                  </span>
                </div>

                <h3 className="font-mono font-bold text-sm text-white break-all select-all">
                  {method.value}
                </h3>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                <a
                  href={method.href}
                  target={method.href.startsWith('http') ? '_blank' : undefined}
                  rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center space-x-1.5 text-xs font-mono font-bold text-[#c4f83e] hover:text-[#d9f99d] transition-colors"
                >
                  <span>{method.actionLabel}</span>
                  {method.href.startsWith('http') ? (
                    <ExternalLink className="w-3.5 h-3.5" />
                  ) : (
                    <Send className="w-3.5 h-3.5" />
                  )}
                </a>

                {method.canCopy && (
                  <button
                    type="button"
                    onClick={() => handleCopy(method.value, method.label)}
                    className="p-2 rounded-lg bg-[#0a2213] border border-white/15 text-[#9fc1a9] hover:text-[#c4f83e] hover:border-[#c4f83e]/40 transition-colors"
                    aria-label={`Copy ${method.label}`}
                  >
                    {copiedItem === method.label ? (
                      <Check className="w-3.5 h-3.5 text-[#c4f83e]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Memorable Clearing Finale Banner */}
        <div className="mt-14 p-8 sm:p-12 rounded-3xl forest-glass-bright border-[#c4f83e]/35 shadow-lime-glow flex flex-col lg:flex-row lg:items-center justify-between gap-8 relative overflow-hidden">
          <div className="space-y-2.5 relative z-10 max-w-2xl">
            <span className="font-script text-2xl sm:text-3xl text-[#c4f83e] block">
              Build. Solve. Innovate. Sustain.
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
              Ready to build real-world technology solutions together.
            </h3>
            <p className="text-xs sm:text-sm text-[#c5dccb]/90">
              {profileData.degree} &middot; {profileData.institution} ({profileData.duration})
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-3 flex-shrink-0">
            <a
              href={`mailto:${profileData.contact.email}?subject=Engineering%20Inquiry%20-%20Harish%20Pranav%20S`}
              className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-[#c4f83e] text-[#040b06] hover:bg-[#d9f99d] font-mono text-xs font-bold shadow-lime-glow transition-all active:scale-95"
            >
              <Mail className="w-4 h-4" />
              <span>Let&apos;s Connect</span>
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center space-x-2 px-5 py-3.5 rounded-xl bg-[#07160d]/90 border border-white/20 text-white hover:border-[#c4f83e]/60 hover:text-[#c4f83e] font-mono text-xs font-semibold transition-all active:scale-95"
            >
              <FileText className="w-4 h-4 text-[#c4f83e]" />
              <span>Preview CV</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
