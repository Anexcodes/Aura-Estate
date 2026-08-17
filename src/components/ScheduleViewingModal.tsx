import React, { useState } from 'react';
import { 
  X, 
  Calendar, 
  Clock, 
  User, 
  Mail, 
  Phone, 
  ShieldCheck, 
  Check, 
  Sparkles,
  Video,
  Eye
} from 'lucide-react';
import { Property, Currency } from '../types';
import { formatPrice } from '../utils/formatters';

interface ScheduleViewingModalProps {
  isOpen: boolean;
  onClose: () => void;
  property: Property | null;
  currency: Currency;
}

export const ScheduleViewingModal: React.FC<ScheduleViewingModalProps> = ({
  isOpen,
  onClose,
  property,
  currency
}) => {
  const [viewingType, setViewingType] = useState<'in-person' | 'virtual'>('in-person');
  const [selectedDate, setSelectedDate] = useState('2026-08-22');
  const [selectedTime, setSelectedTime] = useState('11:00 AM');
  const [attendees, setAttendees] = useState('1-2 Guests');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [confirmationCode, setConfirmationCode] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phone) return;
    const randomRef = 'AS-VIP-' + Math.floor(100000 + Math.random() * 900000);
    setConfirmationCode(randomRef);
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-xl rounded-3xl shadow-2xl border border-[#E2E0D8] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E8E6DF] bg-[#FAF9F6] flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Calendar className="w-5 h-5 text-[#8C6D46]" />
            <h3 className="text-lg font-bold text-[#171717] font-serif-heading">
              {submitted ? 'Showing Confirmed' : 'Schedule VIP Private Showing'}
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
            <div className="w-16 h-16 rounded-full bg-[#FBF7F0] border-2 border-[#C8A27A] flex items-center justify-center mx-auto text-[#8C6D46]">
              <Check className="w-8 h-8" />
            </div>

            <div>
              <span className="text-xs font-mono font-bold text-[#8C6D46] bg-[#FBF7F0] px-3 py-1 rounded-md border border-[#C8A27A]/30">
                CONFIRMATION REF: {confirmationCode}
              </span>
              <h4 className="text-2xl font-bold text-[#171717] font-serif-heading mt-3">
                Your Private Viewing is Reserved
              </h4>
              <p className="text-xs text-[#57554F] mt-2 max-w-md mx-auto leading-relaxed">
                A formal calendar invitation and gate access security credentials have been dispatched to <strong className="text-[#171717]">{email}</strong>.
              </p>
            </div>

            {property && (
              <div className="bg-[#FAF9F6] p-4 rounded-2xl border border-[#E2E0D8] text-left text-xs space-y-1">
                <div className="font-bold text-[#171717]">{property.title}</div>
                <div className="text-[#737067]">{property.location.address}, {property.location.city}</div>
                <div className="text-[#8C6D46] font-semibold pt-1">
                  Scheduled for {selectedDate} at {selectedTime} ({viewingType === 'in-person' ? 'In-Person VIP Tour' : '4K Ultra-HD Live Video Walkthrough'})
                </div>
              </div>
            )}

            <button
              onClick={handleReset}
              className="px-8 py-3 bg-[#1C1B1A] text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-[#33312E] transition-all cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            
            {/* Property Preview Pill if specified */}
            {property && (
              <div className="p-3 bg-[#FAF9F6] rounded-xl border border-[#E2E0D8] flex items-center justify-between">
                <div className="truncate">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C6D46] block">
                    Selected Estate
                  </span>
                  <span className="text-xs font-bold text-[#171717] block truncate">
                    {property.title}
                  </span>
                </div>
                <span className="text-xs font-bold text-[#171717] shrink-0 ml-2">
                  {formatPrice(property.financials.price, currency)}
                </span>
              </div>
            )}

            {/* Viewing Type Selector (In-Person vs 4K Live Video Tour) */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#171717] mb-2">
                Viewing Format
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setViewingType('in-person')}
                  className={`py-2.5 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center space-x-2 transition-all cursor-pointer ${
                    viewingType === 'in-person'
                      ? 'bg-[#1C1B1A] text-white border-[#1C1B1A] shadow-xs'
                      : 'bg-[#FAF9F6] text-[#555] border-[#E2E0D8]'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5 text-[#C8A27A]" />
                  <span>In-Person VIP Showing</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewingType('virtual')}
                  className={`py-2.5 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center space-x-2 transition-all cursor-pointer ${
                    viewingType === 'virtual'
                      ? 'bg-[#1C1B1A] text-white border-[#1C1B1A] shadow-xs'
                      : 'bg-[#FAF9F6] text-[#555] border-[#E2E0D8]'
                  }`}
                >
                  <Video className="w-3.5 h-3.5 text-[#C8A27A]" />
                  <span>4K Live Video Tour</span>
                </button>
              </div>
            </div>

            {/* Date & Time Slot Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#171717] mb-1.5">
                  Preferred Date
                </label>
                <input
                  type="date"
                  required
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#E2E0D8] rounded-xl text-xs text-[#171717] focus:outline-none focus:border-[#C8A27A]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#171717] mb-1.5">
                  Time Slot
                </label>
                <select
                  value={selectedTime}
                  onChange={(e) => setSelectedTime(e.target.value)}
                  className="w-full px-3 py-2 bg-[#FAF9F6] border border-[#E2E0D8] rounded-xl text-xs text-[#171717] focus:outline-none focus:border-[#C8A27A]"
                >
                  <option value="10:00 AM">10:00 AM (Morning Light)</option>
                  <option value="11:30 AM">11:30 AM (Midday)</option>
                  <option value="02:00 PM">02:00 PM (Afternoon)</option>
                  <option value="04:30 PM">04:30 PM (Golden Hour Sunset)</option>
                  <option value="07:00 PM">07:00 PM (Twilight Illumination)</option>
                </select>
              </div>
            </div>

            {/* Guest Details */}
            <div className="space-y-3 pt-2">
              <input
                type="text"
                required
                placeholder="Full Name / Principal Representation"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-[#E2E0D8] rounded-xl text-xs text-[#171717] placeholder-[#8F8C82] focus:outline-none focus:border-[#C8A27A]"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="email"
                  required
                  placeholder="Confidential Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-[#E2E0D8] rounded-xl text-xs text-[#171717] placeholder-[#8F8C82] focus:outline-none focus:border-[#C8A27A]"
                />
                <input
                  type="tel"
                  required
                  placeholder="Direct Telephone / Mobile"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-[#E2E0D8] rounded-xl text-xs text-[#171717] placeholder-[#8F8C82] focus:outline-none focus:border-[#C8A27A]"
                />
              </div>

              <textarea
                rows={2}
                placeholder="Special requirements (e.g., helicopter landing coordinates, private security clearance, translator)..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-[#E2E0D8] rounded-xl text-xs text-[#171717] placeholder-[#8F8C82] focus:outline-none focus:border-[#C8A27A] resize-none"
              />
            </div>

            <div className="flex items-center space-x-2 text-[11px] text-[#737067]">
              <ShieldCheck className="w-4 h-4 text-[#8C6D46] shrink-0" />
              <span>Strict confidentiality and non-disclosure standards maintained for all appointments.</span>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#1C1B1A] hover:bg-[#33312E] text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md cursor-pointer flex items-center justify-center space-x-2"
            >
              <Calendar className="w-4 h-4 text-[#C8A27A]" />
              <span>Confirm & Issue VIP Security Clearance</span>
            </button>

          </form>
        )}

      </div>
    </div>
  );
};
