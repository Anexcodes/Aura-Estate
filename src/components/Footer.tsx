import React, { useState } from 'react';
import { 
  Building2, 
  Sparkles, 
  Mail, 
  Phone, 
  MapPin, 
  ShieldCheck, 
  Send, 
  Check 
} from 'lucide-react';

interface FooterProps {
  onOpenValuation: () => void;
  onOpenContact: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenValuation,
  onOpenContact
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setNewsletterEmail('');
    }, 4000);
  };

  return (
    <footer className="bg-[#171615] text-[#D1CFC7] border-t border-[#2B2927]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Top Newsletter & Off-Market Acquisitions Banner */}
        <div className="bg-[#242220] rounded-3xl p-8 sm:p-10 border border-[#3A3835] mb-16 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-xl">
            <div className="inline-flex items-center space-x-2 text-xs font-semibold text-[#C8A27A] uppercase tracking-widest mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Confidential Private Acquisitions Journal</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white font-serif-heading">
              Access Discreet Off-Market Opportunities
            </h3>
            <p className="text-xs sm:text-sm text-[#A8A59D] mt-2 leading-relaxed">
              Receive strictly non-public listings, private family office dispositions, and global estate market intelligence before open market release.
            </p>
          </div>

          <div className="w-full lg:w-auto shrink-0">
            {subscribed ? (
              <div className="px-6 py-3.5 rounded-2xl bg-[#C8A27A]/20 border border-[#C8A27A] text-[#C8A27A] text-xs font-semibold flex items-center space-x-2">
                <Check className="w-4 h-4" />
                <span>Subscribed to Confidential Private Acquisitions Dispatches.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-2 w-full max-w-md">
                <input
                  type="email"
                  required
                  placeholder="Enter private desk email..."
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="px-4 py-3 bg-[#171615] border border-[#3A3835] rounded-xl text-xs text-white placeholder-[#737067] focus:outline-none focus:border-[#C8A27A] flex-1"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#C8A27A] hover:bg-[#b58f67] text-[#171615] rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center space-x-1.5 shrink-0"
                >
                  <span>Request Access</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Global Offices Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#2B2927]">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg bg-[#242220] text-[#C8A27A] flex items-center justify-center border border-[#3A3835]">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xl font-bold tracking-tight text-white font-serif-heading block">
                  AURA & STONE
                </span>
                <span className="text-[10px] tracking-[0.2em] uppercase text-[#8C8980] font-semibold block">
                  Estates & Asset Management
                </span>
              </div>
            </div>

            <p className="text-xs text-[#8C8980] leading-relaxed max-w-sm">
              An independent global private office dedicated to the acquisition, valuation, and governance of the world's most distinguished architectural residences.
            </p>

            <div className="pt-2 text-xs text-[#C8A27A] font-semibold space-y-1">
              <div className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5" />
                <span>International Desk: +1 (800) 840-AURA</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5" />
                <span>privateoffice@aurastone-estates.com</span>
              </div>
            </div>
          </div>

          {/* Office 1: North America */}
          <div className="space-y-2 text-xs">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-3 text-[#C8A27A]">
              Americas Desk
            </h4>
            <p className="text-white font-medium">Beverly Hills Private Office</p>
            <p className="text-[#8C8980]">9600 Wilshire Boulevard, 8th Fl</p>
            <p className="text-[#8C8980]">Beverly Hills, CA 90212</p>

            <div className="pt-3">
              <p className="text-white font-medium">Manhattan Flagship</p>
              <p className="text-[#8C8980]">767 Fifth Avenue, Suite 3400</p>
              <p className="text-[#8C8980]">New York, NY 10153</p>
            </div>
          </div>

          {/* Office 2: Europe */}
          <div className="space-y-2 text-xs">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-3 text-[#C8A27A]">
              Europe & Alpine
            </h4>
            <p className="text-white font-medium">London Mayfair</p>
            <p className="text-[#8C8980]">28 Berkeley Square, Mayfair</p>
            <p className="text-[#8C8980]">London W1J 6EN, United Kingdom</p>

            <div className="pt-3">
              <p className="text-white font-medium">Zurich Private Banking Desk</p>
              <p className="text-[#8C8980]">Bahnhofstrasse 45</p>
              <p className="text-[#8C8980]">8001 Zurich, Switzerland</p>
            </div>
          </div>

          {/* Quick Actions & Navigation */}
          <div className="space-y-3 text-xs">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-3 text-[#C8A27A]">
              Services & Advisory
            </h4>
            <ul className="space-y-2 text-[#8C8980]">
              <li>
                <button onClick={onOpenValuation} className="hover:text-white transition-colors cursor-pointer">
                  Confidential Asset Valuation
                </button>
              </li>
              <li>
                <button onClick={onOpenContact} className="hover:text-white transition-colors cursor-pointer">
                  Off-Market Sourcing
                </button>
              </li>
              <li>
                <button onClick={onOpenContact} className="hover:text-white transition-colors cursor-pointer">
                  Preventive Estate Governance
                </button>
              </li>
              <li>
                <button onClick={onOpenContact} className="hover:text-white transition-colors cursor-pointer">
                  Family Office Real Estate Trust
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Legal & Regulatory Sub-footer */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-[11px] text-[#737067] gap-4">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-[#8C6D46]" />
            <span>Equal Housing Opportunity. Certified RICS & DRE Accredited Luxury Governance.</span>
          </div>
          <div>
            © {new Date().getFullYear()} Aura & Stone Private Estates Group. All global rights reserved.
          </div>
        </div>

      </div>
    </footer>
  );
};
