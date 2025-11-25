'use client';

import { Check, X } from 'lucide-react';

export default function Pricing() {
  const features = [
    { name: 'Real-time chant analysis', starter: true, pro: true, enterprise: true },
    { name: 'Basic crowd metrics', starter: true, pro: true, enterprise: true },
    { name: 'Audio recording (up to 2 hours)', starter: true, pro: true, enterprise: true },
    { name: 'Mobile app access', starter: true, pro: true, enterprise: true },
    { name: 'Advanced sentiment analysis', starter: false, pro: true, enterprise: true },
    { name: 'Multi-venue support', starter: false, pro: true, enterprise: true },
    { name: 'Historical data & trends', starter: false, pro: true, enterprise: true },
    { name: 'Team collaboration tools', starter: false, pro: true, enterprise: true },
    { name: 'Custom integrations', starter: false, pro: false, enterprise: true },
    { name: 'API access', starter: false, pro: false, enterprise: true },
    { name: 'Dedicated account manager', starter: false, pro: false, enterprise: true },
    { name: 'White-label options', starter: false, pro: false, enterprise: true },

  
  ];

  return (
    <section id="pricing" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.2] text-slate-900 mb-4">
            Choose Your Plan
          </h2>
          <p className="text-lg text-slate-500">
            Select the perfect plan for your team. Upgrade or downgrade anytime.
          </p>
        </div>

        {/* Feature Comparison Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="text-left p-6 bg-slate-50 border-b-2 border-slate-200">
                  <span className="text-lg font-semibold text-slate-900">Features</span>
                </th>
                <th className="p-6 bg-violet-50 border-b-2 border-violet-200">
                  <div className="text-center">
                    <div className="text-xl font-bold text-slate-900 mb-1">Starter</div>
                    <div className="text-3xl font-bold text-violet-600 mb-2">$29</div>
                    <div className="text-sm text-slate-500">per month</div>
                  </div>
                </th>
                <th className="p-6 bg-violet-50 border-b-2 border-violet-200">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2 mb-1">
                      <span className="text-xl font-bold text-slate-900">Pro</span>
                      <span className="bg-emerald-400 text-white text-xs font-bold px-2 py-1 rounded-full">POPULAR</span>
                    </div>
                    <div className="text-3xl font-bold text-violet-600 mb-2">$79</div>
                    <div className="text-sm text-slate-500">per month</div>
                  </div>
                </th>
                <th className="p-6 bg-violet-50 border-b-2 border-violet-200">
                  <div className="text-center">
                    <div className="text-xl font-bold text-slate-900 mb-1">Enterprise</div>
                    <div className="text-3xl font-bold text-violet-600 mb-2">Custom</div>
                    <div className="text-sm text-slate-500">contact sales</div>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {features.map((feature, index) => (
                <tr key={index} className="border-b border-slate-100 hover:bg-slate-50 transition-colors duration-200">
                  <td className="p-6 text-slate-700 font-medium">
                    {feature.name}
                  </td>
                  <td className="p-6 text-center">
                    {feature.starter ? (
                      <Check className="w-6 h-6 text-emerald-400 mx-auto" />
                    ) : (
                      <X className="w-6 h-6 text-slate-300 mx-auto" />
                    )}
                  </td>
                  <td className="p-6 text-center bg-violet-50/30">
                    {feature.pro ? (
                      <Check className="w-6 h-6 text-emerald-400 mx-auto" />
                    ) : (
                      <X className="w-6 h-6 text-slate-300 mx-auto" />
                    )}
                  </td>
                  <td className="p-6 text-center">
                    {feature.enterprise ? (
                      <Check className="w-6 h-6 text-emerald-400 mx-auto" />
                    ) : (
                      <X className="w-6 h-6 text-slate-300 mx-auto" />
                    )}
                  </td>
                </tr>
              ))}
              {/* CTA Row */}
              <tr>
                <td className="p-6"></td>
                <td className="p-6">
                  <button
                    onClick={() => window.location.href = '#contact'}
                    className="w-full py-4 bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-xl transition-all duration-300 shadow-sm hover:shadow-md"
                  >
                    Get Started
                  </button>
                </td>
                <td className="p-6 bg-violet-50/30">
                  <button
                    onClick={() => window.location.href = '#contact'}
                    className="w-full py-4 bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-xl transition-all duration-300 shadow-sm hover:shadow-md"
                  >
                    Get Started
                  </button>
                </td>
                <td className="p-6">
                  <button
                    onClick={() => window.location.href = '#contact'}
                    className="w-full py-4 border-2 border-violet-600 text-violet-600 hover:bg-violet-600 hover:text-white font-semibold rounded-xl transition-all duration-300"
                  >
                    Contact Sales
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Trust Badge */}
        <div className="text-center mt-12">
          <p className="text-sm text-slate-500">
            Trusted by 500+ sports teams worldwide • Cancel anytime • 14-day money-back guarantee
          </p>
        </div>
      </div>
    </section>
  );
}
