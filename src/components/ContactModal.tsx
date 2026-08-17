import React, { useState } from 'react';
import { 
  X, 
  Mail, 
  Phone, 
  Send, 
  Check, 
  Building2, 
  MessageSquare, 
  ShieldCheck, 
  Sparkles,
  FileText
} from 'lucide-react';
import { Property, Currency } from '../types';
import { formatPrice } from '../utils/formatters';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  property: Property | null;
  currency: Currency;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
  property,
  currency
}) => {
  const [inquiryType, setInquiryType] = useState<'Brochure' | 'General' | 'Off-Market' | 'Valuation'>('Brochure');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [buyerType, setBuyerType] = useState('Private Principal');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-[#E2E0D8] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E8E6DF] bg-[#FAF9F6] flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Mail className="w-5 h-5 text-[#8C6D46]" />
            <h3 className="text-lg font-bold text-[#171717] font-serif-heading">
              {property ? 'Inquire Regarding Estate' : 'Aura & Stone Private Office'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#737067] hover:text-[#171717] hover:bg-[#EAE8E0] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-5">
            <div className="w-14 h-14 rounded-full bg-[#FBF7F0] border border-[#C8A27A] flex items-center justify-center mx-auto text-[#8C6D46]">
              <Check className="w-7 h-7" />
            </div>

            <div>
              <h4 className="text-2xl font-bold text-[#171717] font-serif-heading">
                Inquiry Received Confidentially
              </h4>
              <p className="text-xs text-[#57554F] mt-2 leading-relaxed">
                Thank you, {fullName}. A Senior Managing Director from our Private Acquisitions Desk will review your submission and connect directly via <strong className="text-[#171717]">{email}</strong> within 2 hours.
              </p>
            </div>

            <button
              onClick={handleReset}
              className="px-6 py-2.5 bg-[#1C1B1A] text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-[#33312E] transition-all cursor-pointer"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            
            {property && (
              <div className="p-3 bg-[#FAF9F6] rounded-xl border border-[#E2E0D8] text-xs">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C6D46] block">
                  Referenced Property:
                </span>
                <div className="font-bold text-[#171717] mt-0.5 truncate">{property.title}</div>
                <div className="text-[#737067]">{property.location.city} • {formatPrice(property.financials.price, currency)}</div>
              </div>
            )}

            {/* Inquiry Purpose */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#171717] mb-1.5">
                Inquiry Nature
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setInquiryType('Brochure')}
                  className={`py-2 px-3 rounded-xl border text-xs font-semibold text-center transition-all ${
                    inquiryType === 'Brochure' ? 'bg-[#1C1B1A] text-white border-[#1C1B1A]' : 'bg-[#FAF9F6] text-[#555]'
                  }`}
                >
                  Digital High-Res Brochure
                </button>
                <button
                  type="button"
                  onClick={() => setInquiryType('Off-Market')}
                  className={`py-2 px-3 rounded-xl border text-xs font-semibold text-center transition-all ${
                    inquiryType === 'Off-Market' ? 'bg-[#1C1B1A] text-white border-[#1C1B1A]' : 'bg-[#FAF9F6] text-[#555]'
                  }`}
                >
                  Off-Market Acquisitions
                </button>
              </div>
            </div>

            {/* Client Inputs */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#171717] mb-1">
                Your Details
              </label>
              <input
                type="text"
                required
                placeholder="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-[#E2E0D8] rounded-xl text-xs text-[#171717] mb-2.5 focus:outline-none focus:border-[#C8A27A]"
              />

              <div className="grid grid-cols-2 gap-2.5">
                <input
                  type="email"
                  required
                  placeholder="Confidential Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-[#E2E0D8] rounded-xl text-xs text-[#171717] focus:outline-none focus:border-[#C8A27A]"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-[#E2E0D8] rounded-xl text-xs text-[#171717] focus:outline-none focus:border-[#C8A27A]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#171717] mb-1">
                Capacity / Representation
              </label>
              <select
                value={buyerType}
                onChange={(e) => setBuyerType(e.target.value)}
                className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#E2E0D8] rounded-xl text-xs text-[#171717] focus:outline-none focus:border-[#C8A27A]"
              >
                <option value="Private Principal">Private Principal / Buyer</option>
                <option value="Family Office">Family Office / Trust Advisor</option>
                <option value="Corporate Representative">Corporate Executive / Representative</option>
                <option value="Broker Representative">Co-operating Licensed Broker</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#171717] mb-1">
                Confidential Inquiry Notes
              </label>
              <textarea
                rows={3}
                placeholder="Detail your requirements, timeline, or requests..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-[#E2E0D8] rounded-xl text-xs text-[#171717] focus:outline-none focus:border-[#C8A27A] resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#1C1B1A] hover:bg-[#33312E] text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-sm cursor-pointer flex items-center justify-center space-x-2"
            >
              <Send className="w-3.5 h-3.5 text-[#C8A27A]" />
              <span>Submit Confidential Request</span>
            </button>

          </form>
        )}

      </div>
    </div>
  );
};
