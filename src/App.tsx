import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  TrendingUp, 
  Zap, 
  Lock, 
  Globe, 
  ArrowRight, 
  ChevronRight, 
  CheckCircle2, 
  AlertTriangle,
  CreditCard,
  Truck,
  Layers,
  ArrowDownLeft
} from 'lucide-react';
import { motion } from 'motion/react';

const App = () => {
  const [monthlyVolume, setMonthlyVolume] = useState(50000);
  const [savings, setSavings] = useState({ shopify: 0, square: 0 });

  // Calculation Logic based on 2026 market data
  // Shopify Advanced ($399) + 0.6% penalty for 3rd party
  // Square Premium ($149) + 2.9% fixed fee (no BYO)
  useEffect(() => {
    const shopifyPenalty = monthlyVolume * 0.006;
    const edgeSavings = monthlyVolume * 0.005; // Comparison against your +0.5% edge fee vs their higher spreads
    setSavings({
      shopify: Math.round(shopifyPenalty + 300), // Subscription diff + penalty
      square: Math.round(monthlyVolume * 0.004) // Typical spread savings
    });
  }, [monthlyVolume]);

  return (
    <div class="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-indigo-100">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-slate-100 shadow-sm shrink-0">
        <div className="max-w-7xl mx-auto px-10 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-lg italic shadow-md">E</div>
            <span className="text-xl font-bold tracking-tight text-slate-900">Edge Market Hub</span>
          </div>
          <div className="hidden md:flex items-center gap-10 text-[13px] font-semibold text-slate-500 uppercase tracking-wider">
            <a href="#benefits" className="hover:text-indigo-600 transition-colors">Infrastructure</a>
            <a href="#compare" className="hover:text-indigo-600 transition-colors">Efficiency</a>
            <a href="#pricing" className="hover:text-indigo-600 transition-colors">Pricing</a>
          </div>
          <button className="bg-slate-900 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-slate-800 transition-all active:scale-95 shadow-lg cursor-pointer">
            Sign Up Free
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto">
        {/* Hero Section: Split Layout Pattern */}
        <header className="flex flex-col lg:flex-row min-h-[calc(100vh-80px)] border-x border-slate-100 bg-white">
          {/* Left Column: Editorial Value Prop */}
          <div className="lg:w-[55%] p-8 md:p-16 flex flex-col justify-center border-r border-slate-100 bg-white">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-xl"
            >
              <div className="inline-flex items-center gap-2 text-indigo-600 font-bold text-xs uppercase tracking-widest mb-6">
                <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-pulse"></span>
                The Anti-Platform Infrastructure
              </div>
              <h1 className="text-6xl md:text-[84px] leading-[0.95] font-black tracking-tighter text-slate-900 mb-8 font-display">
                Stop the<br/><span className="text-indigo-600 italic">Success Tax.</span>
              </h1>
              <p className="text-xl text-slate-500 max-w-md leading-relaxed mb-12 font-medium">
                Most platforms penalize scale. We provide the invisible pipes to help you keep 100% of your gateway choices.
              </p>
              
              <div className="flex flex-wrap items-center gap-10">
                <div>
                  <p className="text-[40px] font-light text-slate-900 font-display">0%</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Platform Fee</p>
                </div>
                <div className="hidden sm:block w-px h-12 bg-slate-200"></div>
                <div>
                  <p className="text-[40px] font-light text-slate-900 font-display">$0</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Transaction Surcharge</p>
                </div>
                <div className="hidden sm:block w-px h-12 bg-slate-200"></div>
                <div>
                  <p className="text-[40px] font-light text-slate-900 font-display">BYO</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Payments Choice</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mt-12">
                <button className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 group shadow-xl shadow-indigo-100 cursor-pointer">
                  Launch Your Store <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Hero Visual/Calculator Backdrop */}
          <div className="lg:w-[45%] bg-[#F1F5F9] p-8 md:p-12 flex flex-col justify-center overflow-hidden relative">
            <div className="absolute inset-0 bg-linear-to-br from-indigo-100/30 to-transparent opacity-50"></div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="bg-white rounded-[40px] p-8 md:p-10 shadow-2xl border border-slate-200 relative z-10"
            >
              <div className="flex justify-between items-start mb-10">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Efficiency Yield</h3>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wide">Enterprise Comparison</p>
                </div>
                <div className="px-3 py-1 bg-green-50 text-green-600 text-[10px] font-black rounded-full border border-green-100 uppercase tracking-tight">
                  +18.4% Net Margin
                </div>
              </div>

              <div className="space-y-8 mb-10">
                <div>
                  <div className="flex justify-between text-[11px] font-bold mb-3">
                    <span className="text-slate-400 uppercase tracking-widest">Standard Platform Tier</span>
                    <span className="text-slate-900 font-display text-sm font-black">$28,800/yr</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-slate-300 rounded-full"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[11px] font-bold mb-3">
                    <span className="text-indigo-600 uppercase tracking-widest">Edge Infrastructure</span>
                    <span className="text-indigo-600 font-display text-sm font-black">$1,188/yr</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: "15%" }}
                      transition={{ duration: 1.5, delay: 0.5 }}
                      className="h-full bg-indigo-600 rounded-full"
                    ></motion.div>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-slate-900 rounded-[24px] text-center shadow-inner">
                <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-1">Annual Retained Profit</p>
                <p className="text-4xl font-black text-white italic tracking-tighter font-display">$27,612.00</p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                {["0% Shopify Tax", "BYO Stripe/Adyen", "Native Inventory", "White-Glove Export"].map((text) => (
                  <div key={text} className="flex items-center gap-2 text-[10px] font-bold text-slate-600 uppercase tracking-tight">
                    <div className="w-4 h-4 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">✓</div>
                    {text}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </header>

        {/* Comparison Tools (Preserved Functionality) */}
        <section className="py-24 bg-white px-8 md:px-16" id="compare">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-black mb-12 tracking-tighter text-slate-900 uppercase">Simulate Your <span className="text-indigo-600">Freedom</span></h2>
            
            <div className="grid md:grid-cols-2 gap-16 items-start">
              <div className="space-y-12">
                <div>
                  <div className="flex justify-between items-baseline mb-6">
                    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Monthly Volume</label>
                    <span className="text-4xl font-black text-indigo-600 font-display">${monthlyVolume.toLocaleString()}</span>
                  </div>
                  <input 
                    type="range" 
                    min="5000" 
                    max="500000" 
                    step="5000"
                    value={monthlyVolume}
                    onChange={(e) => setMonthlyVolume(parseInt(e.target.value))}
                    className="w-full h-1.5 bg-slate-100 rounded-full appearance-none cursor-pointer accent-indigo-600"
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-6 bg-[#F8FAFC] rounded-2xl border border-slate-100">
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Vs Shopify Yearly</p>
                      <p className="text-2xl font-black text-slate-900 font-display">${(savings.shopify * 12).toLocaleString()}</p>
                    </div>
                    <div className="text-indigo-600"><Layers className="w-5 h-5" /></div>
                  </div>
                  <div className="flex items-center justify-between p-6 bg-[#F8FAFC] rounded-2xl border border-slate-100">
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Vs Square Yearly</p>
                      <p className="text-2xl font-black text-slate-900 font-display">${(savings.square * 12).toLocaleString()}</p>
                    </div>
                    <div className="text-indigo-600"><CreditCard className="w-5 h-5" /></div>
                  </div>
                </div>
              </div>

              <div className="p-10 bg-slate-50 rounded-[32px] border border-slate-100">
                <h4 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-8">Platform Logic</h4>
                <div className="space-y-8">
                  {[
                    { title: "Zero Penalties", desc: "Use any gateway. We take 0% of the movement." },
                    { title: "Direct Choice", desc: "Connect your already negotiated carrier accounts." },
                    { title: "Full Ownership", desc: "Your data, your customers, your choice of stack." }
                  ].map((item, idx) => (
                    <div key={idx} className="flex gap-4">
                      <div className="w-2 h-2 rounded-full bg-indigo-600 mt-1.5 shrink-0"></div>
                      <div>
                        <p className="font-bold text-sm text-slate-900">{item.title}</p>
                        <p className="text-xs text-slate-500 font-medium leading-relaxed mt-1">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Tiers Implementation */}
        <section className="py-32 bg-[#F8FAFC] px-8 md:px-16" id="pricing">
          <div className="text-center mb-20 max-w-2xl mx-auto">
            <h2 className="text-4xl font-black text-slate-900 tracking-tighter mb-4 italic">Predictable Operations.</h2>
            <p className="text-slate-500 font-medium">Simple tiers designed for high-performance commerce teams.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
             <div className="bg-white p-10 rounded-[32px] border border-slate-200 flex flex-col hover:shadow-xl transition-all h-full">
              <div className="mb-10">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Micro-Starter</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-black text-slate-900 font-display">$0</span>
                  <span className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">/mo</span>
                </div>
              </div>
              <ul className="space-y-5 mb-12 flex-grow">
                {["50 Transactions /mo", "5% Integrated Fee", "Edge Payment Stack", "Modern Library"].map(f => (
                  <li key={f} className="flex items-center gap-3 text-xs font-bold text-slate-600">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600" /> {f}
                  </li>
                ))}
              </ul>
              <button className="w-full py-4 rounded-full border-2 border-slate-100 text-sm font-black uppercase tracking-widest hover:border-indigo-600 hover:text-indigo-600 transition-all cursor-pointer">Start Free</button>
            </div>

            <div className="bg-white p-10 rounded-[32px] border-b-8 border-indigo-600 flex flex-col shadow-2xl relative z-10 h-full">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-600 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">Best Yield</div>
              <div className="mb-10">
                <h3 className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-2">Growth Tier</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-black text-slate-900 font-display">$99</span>
                  <span className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">/mo</span>
                </div>
              </div>
              <ul className="space-y-5 mb-12 flex-grow">
                {["0% Gateway Fee (BYO)", "0% Carrier Markup", "Unlimited Skus", "Priority Analytics"].map(f => (
                  <li key={f} className="flex items-center gap-3 text-xs font-bold text-slate-900">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600" /> {f}
                  </li>
                ))}
              </ul>
              <button className="w-full py-4 rounded-full bg-slate-900 text-white text-sm font-black uppercase tracking-widest hover:bg-indigo-600 hover:shadow-indigo-200 transition-all shadow-lg cursor-pointer">Upgrade Now</button>
            </div>
          </div>
        </section>

        {/* Integration Bar */}
        <section className="py-12 border-y border-slate-100 bg-white">
          <div className="max-w-7xl mx-auto px-10 flex justify-between items-center">
            <div className="flex gap-12 items-center">
               <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Connect Anything</span>
               <div className="flex gap-10 opacity-40 grayscale items-center">
                  <span className="text-sm font-black italic tracking-tighter">STRIPE</span>
                  <span className="text-sm font-black italic tracking-tighter">ADYEN</span>
                  <span className="text-sm font-black italic tracking-tighter">SHIPPO</span>
                  <span className="text-sm font-black italic tracking-tighter font-sans">BRAINTREE</span>
               </div>
            </div>
            <div className="hidden md:block text-[10px] text-slate-400 font-bold uppercase tracking-widest">
              Built for choices.
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-slate-200 py-12 px-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-slate-200 rounded-lg flex items-center justify-center text-slate-600 font-bold text-sm italic">E</div>
            <span className="font-bold text-slate-400 uppercase tracking-widest text-[10px]">Edge Infrastructure Systems</span>
          </div>
          <p className="text-slate-400 text-xs font-medium">© 2026 Edge Infrastructure Systems — All rights reserved.</p>
          <div className="flex gap-8 text-[10px] font-bold uppercase tracking-widest text-slate-400">
            <a href="#" className="hover:text-indigo-600">Terms</a>
            <a href="#" className="hover:text-indigo-600">Privacy</a>
            <a href="#" className="hover:text-indigo-600">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
