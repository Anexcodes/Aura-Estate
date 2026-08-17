import React, { useState } from 'react';
import { 
  Building2, 
  ShieldCheck, 
  KeyRound, 
  TrendingUp, 
  Sparkles, 
  Check, 
  ArrowRight, 
  DollarSign, 
  Calculator, 
  Phone, 
  Mail, 
  Send,
  FileCheck,
  Award
} from 'lucide-react';
import { ESTATE_SERVICES } from '../data/properties';
import { Currency, PropertyType } from '../types';
import { formatPrice } from '../utils/formatters';

interface EstateServicesProps {
  currency: Currency;
  onOpenContact: () => void;
}

export const EstateServices: React.FC<EstateServicesProps> = ({
  currency,
  onOpenContact
}) => {
  // Valuation Estimator Form State
  const [valCity, setValCity] = useState('Los Angeles');
  const [valType, setValType] = useState<PropertyType>('Modernist Estate');
  const [valSqft, setValSqft] = useState(8500);
  const [valBeds, setValBeds] = useState(5);
  const [valBaths, setValBaths] = useState(6);
  const [valCondition, setValCondition] = useState<'Mint / Brand New' | 'Excellent Renovated' | 'Good Condition'>('Mint / Brand New');
  const [valPool, setValPool] = useState(true);
  const [valWaterfront, setValWaterfront] = useState(false);
  const [valView, setValView] = useState(true);

  // Valuation Request Feedback
  const [valuationSuccess, setValuationSuccess] = useState(false);
  const [clientEmail, setClientEmail] = useState('');
  const [clientName, setClientName] = useState('');

  // Base price calculation algorithm
  const calculateEstimate = () => {
    let baseRatePerSqft = 2200; // base in USD

    if (valCity === 'Los Angeles' || valCity === 'New York') baseRatePerSqft = 2700;
    if (valCity === 'London' || valCity === 'Zurich') baseRatePerSqft = 2900;
    if (valCity === 'Cap Ferrat' || valCity === 'Aspen') baseRatePerSqft = 3100;
    if (valCity === 'Miami Beach') baseRatePerSqft = 2600;
    if (valCity === 'Dubai') baseRatePerSqft = 1800;

    if (valType === 'Penthouse' || valType === 'Waterfront Mansion') baseRatePerSqft *= 1.25;
    if (valCondition === 'Mint / Brand New') baseRatePerSqft *= 1.15;
    if (valCondition === 'Good Condition') baseRatePerSqft *= 0.9;
    if (valWaterfront) baseRatePerSqft *= 1.3;
    if (valPool) baseRatePerSqft += 150;
    if (valView) baseRatePerSqft += 200;

    const estimatedValue = Math.round(valSqft * baseRatePerSqft);
    const lowRange = Math.round(estimatedValue * 0.94);
    const highRange = Math.round(estimatedValue * 1.06);
    const estimatedRentalMonthly = Math.round((estimatedValue * 0.052) / 12);

    return { estimatedValue, lowRange, highRange, estimatedRentalMonthly, baseRatePerSqft: Math.round(baseRatePerSqft) };
  };

  const estimate = calculateEstimate();

  const handleRequestFormalDossier = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientEmail || !clientName) return;
    setValuationSuccess(true);
    setTimeout(() => {
      setValuationSuccess(false);
      setClientEmail('');
      setClientName('');
    }, 6000);
  };

  return (
    <div className="py-12 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center space-x-2 text-xs font-semibold text-[#8C6D46] uppercase tracking-widest mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Private Office & Stewardship</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#171717] font-serif-heading">
            Comprehensive Estate Governance & Advisory
          </h2>
          <p className="text-[#66635B] text-sm sm:text-base mt-2">
            Providing discerning families, sovereign investors, and estates with unparalleled asset management, preventive architectural stewardship, and private portfolio intelligence.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ESTATE_SERVICES.map((service, idx) => (
            <div
              key={service.id}
              className="bg-white p-6 sm:p-7 rounded-2xl border border-[#E2E0D8] shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#1C1B1A] text-[#C8A27A] flex items-center justify-center mb-4">
                  {idx === 0 && <Building2 className="w-6 h-6" />}
                  {idx === 1 && <ShieldCheck className="w-6 h-6" />}
                  {idx === 2 && <KeyRound className="w-6 h-6" />}
                  {idx === 3 && <TrendingUp className="w-6 h-6" />}
                </div>

                <h3 className="text-lg font-bold text-[#171717] font-serif-heading mb-2">
                  {service.title}
                </h3>
                <p className="text-xs text-[#57554F] leading-relaxed mb-4">
                  {service.shortDesc}
                </p>

                <ul className="space-y-2 border-t border-[#F0EFEA] pt-4 mb-4">
                  {service.bullets.map((b, i) => (
                    <li key={i} className="text-xs text-[#403E39] flex items-center space-x-2">
                      <Check className="w-3.5 h-3.5 text-[#8C6D46] shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={onOpenContact}
                className="mt-2 text-xs font-bold text-[#8C6D46] hover:text-[#171717] flex items-center space-x-1 transition-colors cursor-pointer"
              >
                <span>Engage Private Office</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Interactive Asset Valuation Calculator Component */}
        <div id="valuation-calculator" className="bg-white rounded-3xl border border-[#E2E0D8] p-6 sm:p-10 shadow-sm">
          <div className="max-w-3xl mb-8">
            <div className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-[#8C6D46] bg-[#FBF7F0] px-3 py-1 rounded-md border border-[#C8A27A]/30 mb-2">
              <Calculator className="w-3.5 h-3.5" />
              <span>Real-Time Valuation & Yield Engine</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#171717] font-serif-heading">
              Confidential Estate Valuation Estimator
            </h3>
            <p className="text-xs sm:text-sm text-[#737067] mt-1">
              Simulate current market pricing benchmarks and projected prime rental yield based on architectural metrics.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Input Controls (Left 7 Cols) */}
            <div className="lg:col-span-7 space-y-5">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#171717] mb-1.5">
                    Location / Gateway Hub
                  </label>
                  <select
                    value={valCity}
                    onChange={(e) => setValCity(e.target.value)}
                    className="w-full px-3 py-2.5 bg-[#FAF9F6] border border-[#E2E0D8] rounded-xl text-xs font-medium text-[#171717] focus:outline-none focus:border-[#C8A27A]"
                  >
                    <option value="Los Angeles">Los Angeles (Bel Air / Beverly Hills)</option>
                    <option value="New York">New York (Central Park / Tribeca)</option>
                    <option value="London">London (Mayfair / Belgravia)</option>
                    <option value="Cap Ferrat">Côte d'Azur / Monaco</option>
                    <option value="Aspen">Aspen, Colorado</option>
                    <option value="Zurich">Zurich Gold Coast</option>
                    <option value="Miami Beach">Miami Beach / Star Island</option>
                    <option value="Dubai">Dubai Palm Jumeirah</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#171717] mb-1.5">
                    Property Typology
                  </label>
                  <select
                    value={valType}
                    onChange={(e) => setValType(e.target.value as PropertyType)}
                    className="w-full px-3 py-2.5 bg-[#FAF9F6] border border-[#E2E0D8] rounded-xl text-xs font-medium text-[#171717] focus:outline-none focus:border-[#C8A27A]"
                  >
                    <option value="Modernist Estate">Modernist Architectural Estate</option>
                    <option value="Penthouse">High-Rise Penthouse Quadplex</option>
                    <option value="Waterfront Mansion">Prime Waterfront Mansion</option>
                    <option value="Townhouse">Historic Georgian/Regency Townhouse</option>
                    <option value="Chalet">Alpine Timber & Stone Chalet</option>
                    <option value="Villa">Mediterranean Classic Villa</option>
                  </select>
                </div>
              </div>

              {/* Interior Area Slider */}
              <div>
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-[#171717]">Interior Living Area</span>
                  <span className="text-[#8C6D46]">{valSqft.toLocaleString()} sq ft ({(valSqft * 0.0929).toFixed(0)} m²)</span>
                </div>
                <input
                  type="range"
                  min={3000}
                  max={25000}
                  step={500}
                  value={valSqft}
                  onChange={(e) => setValSqft(Number(e.target.value))}
                  className="w-full h-2 bg-[#E8E6DF] rounded-lg appearance-none cursor-pointer accent-[#1C1B1A]"
                />
              </div>

              {/* Bedrooms & Bathrooms */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#171717] mb-1.5">
                    Bedrooms ({valBeds})
                  </label>
                  <div className="flex space-x-1.5">
                    {[3, 4, 5, 6, 8].map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setValBeds(b)}
                        className={`flex-1 py-2 text-xs font-bold rounded-lg border transition-all ${
                          valBeds === b ? 'bg-[#1C1B1A] text-white border-[#1C1B1A]' : 'bg-[#FAF9F6] text-[#555]'
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#171717] mb-1.5">
                    Bathrooms ({valBaths})
                  </label>
                  <div className="flex space-x-1.5">
                    {[4, 5, 6, 8, 10].map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setValBaths(b)}
                        className={`flex-1 py-2 text-xs font-bold rounded-lg border transition-all ${
                          valBaths === b ? 'bg-[#1C1B1A] text-white border-[#1C1B1A]' : 'bg-[#FAF9F6] text-[#555]'
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Premium Attributes Toggle */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#171717] mb-2">
                  Special Architectural Attributes
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setValWaterfront(!valWaterfront)}
                    className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center space-x-1.5 transition-all ${
                      valWaterfront ? 'bg-[#1C1B1A] text-white border-[#1C1B1A]' : 'bg-[#FAF9F6] text-[#555] border-[#E2E0D8]'
                    }`}
                  >
                    <Check className={`w-3.5 h-3.5 ${valWaterfront ? 'text-[#C8A27A]' : 'opacity-30'}`} />
                    <span>Waterfront Frontage</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setValPool(!valPool)}
                    className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center space-x-1.5 transition-all ${
                      valPool ? 'bg-[#1C1B1A] text-white border-[#1C1B1A]' : 'bg-[#FAF9F6] text-[#555] border-[#E2E0D8]'
                    }`}
                  >
                    <Check className={`w-3.5 h-3.5 ${valPool ? 'text-[#C8A27A]' : 'opacity-30'}`} />
                    <span>Infinity Pool / Spa</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setValView(!valView)}
                    className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center space-x-1.5 transition-all ${
                      valView ? 'bg-[#1C1B1A] text-white border-[#1C1B1A]' : 'bg-[#FAF9F6] text-[#555] border-[#E2E0D8]'
                    }`}
                  >
                    <Check className={`w-3.5 h-3.5 ${valView ? 'text-[#C8A27A]' : 'opacity-30'}`} />
                    <span>Horizon Views</span>
                  </button>
                </div>
              </div>

            </div>

            {/* Valuation Results & Formal Request (Right 5 Cols) */}
            <div className="lg:col-span-5 bg-[#FAF9F6] p-6 sm:p-7 rounded-2xl border border-[#E2E0D8] flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#8C6D46]">
                  Estimated Market Value Benchmark
                </span>

                <div className="text-3xl sm:text-4xl font-bold text-[#171717] font-serif-heading mt-1">
                  {formatPrice(estimate.estimatedValue, currency)}
                </div>

                <div className="text-xs text-[#737067] mt-1">
                  Estimated Range: {formatPrice(estimate.lowRange, currency)} – {formatPrice(estimate.highRange, currency)}
                </div>

                <div className="mt-6 pt-4 border-t border-[#E8E6DF] space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#555]">Benchmark Rate / sq ft:</span>
                    <span className="font-semibold text-[#171717]">
                      ${estimate.baseRatePerSqft.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#555]">Estimated Prime Rental Yield:</span>
                    <span className="font-semibold text-emerald-700">5.2% Gross</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#555]">Projected Monthly Rental:</span>
                    <span className="font-semibold text-[#171717]">
                      {formatPrice(estimate.estimatedRentalMonthly, currency)} /mo
                    </span>
                  </div>
                </div>
              </div>

              {/* Request Formal Appraisal Dossier Form */}
              <div className="mt-6 pt-5 border-t border-[#E8E6DF]">
                {valuationSuccess ? (
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold flex items-center space-x-2">
                    <FileCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span>Appraisal dossier requested. A Senior Managing Director will contact you confidentially within 2 hours.</span>
                  </div>
                ) : (
                  <form onSubmit={handleRequestFormalDossier} className="space-y-2.5">
                    <span className="text-xs font-bold text-[#171717] block">
                      Request Certified Bank-Grade Appraisal Dossier
                    </span>
                    <input
                      type="text"
                      placeholder="Your Full Name / Principal"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-[#DDD9CE] rounded-lg text-xs focus:outline-none focus:border-[#C8A27A]"
                    />
                    <input
                      type="email"
                      placeholder="Confidential Email or Family Office Desk"
                      required
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-[#DDD9CE] rounded-lg text-xs focus:outline-none focus:border-[#C8A27A]"
                    />
                    <button
                      type="submit"
                      className="w-full py-2.5 bg-[#1C1B1A] hover:bg-[#33312E] text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center space-x-1.5"
                    >
                      <Send className="w-3.5 h-3.5 text-[#C8A27A]" />
                      <span>Deliver Confidential Appraisal</span>
                    </button>
                  </form>
                )}
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
