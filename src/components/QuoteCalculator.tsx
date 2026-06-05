import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck } from 'lucide-react';

export default function QuoteCalculator() {
  const [projectType, setProjectType] = useState<'single' | 'two' | 'villa' | 'commercial'>('single');
  const [metricValue, setMetricValue] = useState<number>(1500); // Sq.ft
  const [interiorsOn, setInteriorsOn] = useState(true);
  const [landscapeOn, setLandscapeOn] = useState(false);
  const [smartEcoOn, setSmartEcoOn] = useState(false);

  const calculateCosts = () => {
    let unitCostBase = 9500; // Base rate per sq.ft
    if (projectType === 'two') unitCostBase = 11000;
    if (projectType === 'villa') unitCostBase = 15000;
    if (projectType === 'commercial') unitCostBase = 12000;

    let rawCost = metricValue * unitCostBase;
    let interiorAddon = interiorsOn ? rawCost * 0.08 : 0;
    let landscapeAddon = landscapeOn ? rawCost * 0.05 : 0;
    let ecoDiscountsMultiplier = smartEcoOn ? 1.04 : 1.0;

    const computedTotalRaw = (rawCost + interiorAddon + landscapeAddon) * ecoDiscountsMultiplier;
    
    const lkrMillionValue = computedTotalRaw / 1000000;
    const completionScaleDays = Math.ceil(metricValue / 50);

    return {
      totalLKR: lkrMillionValue.toFixed(1),
      rawLKRFormated: computedTotalRaw.toLocaleString(undefined, { maximumFractionDigits: 0 }),
      months: Math.ceil(completionScaleDays / 30),
      metricName: 'Sq.ft'
    };
  };

  const costData = calculateCosts();

  const handleTypeChange = (type: 'single' | 'two' | 'villa' | 'commercial') => {
    setProjectType(type);
    if (type === 'single') setMetricValue(1200);
    else if (type === 'two') setMetricValue(2200);
    else if (type === 'villa') setMetricValue(3500);
    else setMetricValue(4500);
  };

  return (
    <section id="quote-calc" className="py-24 bg-[#041212] border-t border-b border-white/5 relative">
      <div className="absolute top-0 right-1/4 w-[350px] h-[350px] bg-sky-900/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 space-y-16">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-block px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-[10px] font-bold uppercase tracking-[0.2em]">
            Cost Estimator
          </span>
          <h3 className="font-sans font-black text-3xl sm:text-4xl text-white tracking-tight">
            Instant Build Estimator
          </h3>
          <p className="font-sans text-xs text-slate-400 max-w-lg mx-auto">
            Get quick dynamic cost estimation based on current material prices and required square footage in Sri Lanka.
          </p>
        </div>

        <div id="calculator-panel" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-5xl mx-auto bg-[#020B0B] border border-white/10 p-6 sm:p-8 rounded-none relative">
          <div className="lg:col-span-7 space-y-6 text-left">
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-500 font-sans tracking-widest mb-3">1. Select Project Type</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: 'single', label: 'Single Story', icon: 'Basic Home' },
                  { id: 'two', label: 'Two Story', icon: 'Family Home' },
                  { id: 'villa', label: 'Luxury Villa', icon: 'Modern Design' },
                  { id: 'commercial', label: 'Commercial', icon: 'Office Space' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleTypeChange(item.id as any)}
                    className={`p-3 rounded-none border text-center font-sans tracking-wide transition-all cursor-pointer ${
                      projectType === item.id
                        ? 'bg-teal-500/10 border-teal-500 text-teal-400 font-bold'
                        : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/15 hover:text-white'
                    }`}
                  >
                    <p className="text-xs font-bold leading-snug">{item.label}</p>
                    <p className="text-[8.5px] font-mono text-slate-500 mt-1 leading-none">{item.icon}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-baseline">
                <p className="text-[10px] uppercase font-bold text-slate-500 font-sans tracking-widest">
                  2. Define Floor Area (Sq.ft)
                </p>
                <div className="font-mono text-xs font-black text-white bg-[#041212] px-2.5 py-1 rounded-none border border-white/10">
                  {metricValue} {costData.metricName}
                </div>
              </div>
              <div className="bg-[#041212] p-4 border border-white/5 rounded-none space-y-2">
                <input
                  type="range"
                  min={500}
                  max={8000}
                  step={100}
                  value={metricValue}
                  onChange={(e) => setMetricValue(parseInt(e.target.value))}
                  className="w-full accent-teal-500 bg-white/5 border-none rounded-none h-1.5 cursor-pointer focus:outline-none"
                />
                <div className="flex justify-between font-mono text-[9px] text-slate-500">
                  <span>Min: 500</span>
                  <span>Range Slider Span Threshold</span>
                  <span>Max: 8000</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-[10px] uppercase font-bold text-slate-500 font-sans tracking-widest">3. Add-on Services</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <label className="flex items-center space-x-3 p-3 bg-white/5 border border-white/10 rounded-none hover:border-white/15 transition-all cursor-pointer">
                  <input
                    type="checkbox"
                    checked={interiorsOn}
                    onChange={(e) => setInteriorsOn(e.target.checked)}
                    className="rounded-none text-teal-500 focus:ring-teal-500/20 bg-slate-900 border-slate-700 h-4 w-4"
                  />
                  <div className="flex flex-col text-left">
                    <span className="text-xs font-bold text-white">3D Interior Render</span>
                    <span className="text-[9px] text-slate-450">+8% Detailed layouts</span>
                  </div>
                </label>

                <label className="flex items-center space-x-3 p-3 bg-white/5 border border-white/10 rounded-none hover:border-white/15 transition-all cursor-pointer">
                  <input
                    type="checkbox"
                    checked={landscapeOn}
                    onChange={(e) => setLandscapeOn(e.target.checked)}
                    className="rounded-none text-teal-500 focus:ring-teal-500/20 bg-slate-900 border-slate-700 h-4 w-4"
                  />
                  <div className="flex flex-col text-left">
                    <span className="text-xs font-bold text-white">Landscape Design</span>
                    <span className="text-[9px] text-slate-450">+5% Gardens & Pools</span>
                  </div>
                </label>

                <label className="flex items-center space-x-3 p-3 bg-white/5 border border-white/10 rounded-none hover:border-white/15 transition-all cursor-pointer">
                  <input
                    type="checkbox"
                    checked={smartEcoOn}
                    onChange={(e) => setSmartEcoOn(e.target.checked)}
                    className="rounded-none text-teal-500 focus:ring-teal-500/20 bg-slate-900 border-slate-700 h-4 w-4"
                  />
                  <div className="flex flex-col text-left">
                    <span className="text-xs font-bold text-white">Smart Home Integrations</span>
                    <span className="text-[9px] text-slate-450">+4% Auto-Lighting</span>
                  </div>
                </label>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-gradient-to-b from-[#041212] to-[#020B0B] border border-white/10 rounded-none p-6 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="text-left relative">
                <span className="text-[9px] font-sans font-bold text-slate-500 uppercase tracking-widest block mb-1">Estimated Construction Cost</span>
                <p className="text-3xl font-black text-teal-500 font-sans tracking-tight flex items-baseline">
                  <span className="text-sm font-sans mr-1 text-slate-400">LKR</span>
                  <span>{costData.totalLKR}</span>
                  <span className="text-lg font-bold ml-1.5 text-white">Million</span>
                </p>
                <p className="text-[10px] text-slate-400 font-mono mt-1 pr-4">
                  Approx. LKR {costData.rawLKRFormated} (inclusive of standard finishes)
                </p>
              </div>

              <div className="space-y-3.5 pt-4 border-t border-white/10 text-left text-xs">
                <div className="flex items-center justify-between font-mono">
                  <span className="text-slate-450 uppercase text-[10px] font-bold">Planned Scale:</span>
                  <span className="text-white font-semibold">{metricValue} Sq.ft</span>
                </div>
                <div className="flex items-center justify-between font-mono">
                  <span className="text-slate-450 uppercase text-[10px] font-bold">Structural Class:</span>
                  <span className="text-white font-semibold">{projectType === 'commercial' ? 'Commercial Load' : 'Residential'}</span>
                </div>
                <div className="flex items-center justify-between font-mono">
                  <span className="text-slate-450 uppercase text-[10px] font-bold">Build Duration:</span>
                  <span className="text-white font-semibold">~{costData.months} Months</span>
                </div>
              </div>

              <div className="bg-white/5 p-4 rounded-none border border-white/5 flex items-start space-x-3 text-left">
                <ShieldCheck className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <p className="text-[11px] text-slate-350 leading-normal">
                  Values are estimated based on local district labor rates and standard raw material costs. Exact quotes rely on precise topography and finish selections.
                </p>
              </div>
            </div>

            <div className="pt-6">
              <button
                id="calc-register-btn"
                className="w-full py-3.5 bg-teal-500 hover:bg-teal-600 font-bold border-none rounded-none text-white text-xs uppercase tracking-widest flex items-center justify-center space-x-2 transition-all cursor-pointer"
              >
                <span>Request Custom BOQ Quote</span>
                <ArrowRight className="w-4 h-4 ml-1 text-white" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
