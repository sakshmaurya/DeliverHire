import React from 'react';
import { Link } from 'react-router-dom';
import { Bike, ShoppingBag, Utensils, Package, Truck, Boxes, ArrowRight } from 'lucide-react';

export const SolutionsPage: React.FC = () => {
  const solutions = [
    {
      title: 'Quick-Commerce & Dark Stores',
      icon: ShoppingBag,
      description: 'Instant 10-minute grocery delivery riders trained for micro-cluster deliveries, rapid turnaround, and dark store sorting.',
      benefits: ['Hyperlocal 2 km radius matching', 'Shift flexibility (Day, Night, Weekend)', 'Peak surge attendance incentives'],
      cta: 'Hire Dark Store Riders',
      link: '/employer/jobs/create'
    },
    {
      title: 'Food Delivery & Cloud Kitchens',
      icon: Utensils,
      description: 'Dedicated and on-demand delivery boys for multi-brand cloud kitchens, restaurant chains, and food aggregators.',
      benefits: ['Familiar with lunch & dinner peak slots', 'Direct WhatsApp dispatch coordination', 'Hot bag and smartphone ready'],
      cta: 'Hire Food Riders',
      link: '/employer/jobs/create'
    },
    {
      title: 'E-Commerce Retail Logistics',
      icon: Package,
      description: 'High-capacity parcel delivery associates capable of managing 40 to 60 parcels daily with cash-on-delivery collection.',
      benefits: ['Route density familiarity in residential clusters', 'Cash-on-delivery handling experience', 'Van & Two-wheeler mixed fleet options'],
      cta: 'Hire E-Commerce Associates',
      link: '/employer/jobs/create'
    },
    {
      title: 'Express Courier & Parcel Dispatch',
      icon: Truck,
      description: 'Same-day and next-day point-to-point courier riders with valid commercial and private two-wheeler licences.',
      benefits: ['Document & fragile parcel handling', 'Inter-city hub to hub connectivity', 'Police background check verification'],
      cta: 'Hire Courier Riders',
      link: '/employer/jobs/create'
    },
    {
      title: 'Warehouse & Fulfillment Staff',
      icon: Boxes,
      description: 'Staging, scanning, binning, and dispatch assistants for major regional logistics distribution centers.',
      benefits: ['Barcode scanner & handheld terminal trained', 'Day & Night rotational shifts', 'ESIC & PF compliant onboarding'],
      cta: 'Hire Warehouse Staff',
      link: '/employer/jobs/create'
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="bg-orange-100 text-orange-900 text-xs font-bold px-3 py-1 rounded-full border border-orange-200">
            Industry Solutions
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Tailored <span className="gradient-blue-text">Delivery Hiring Solutions</span> for Every Sector
          </h1>
          <p className="text-slate-600 text-xs sm:text-base leading-relaxed">
            Whether you operate an instant grocery dark store, a restaurant cloud kitchen, or a regional courier network, DeliverHire gives you verified rider pools on demand.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((sol, index) => {
            const Icon = sol.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:border-orange-500 hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-500 flex items-center justify-center font-bold mb-6">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg mb-2">{sol.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-6">{sol.description}</p>
                  
                  <div className="space-y-2 border-t border-slate-100 pt-4">
                    {sol.benefits.map((b, i) => (
                      <div key={i} className="text-xs text-slate-700 font-semibold flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#F97316]"></span>
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100">
                  <Link
                    to={sol.link}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-orange-50 hover:bg-orange-100 text-orange-600 font-bold text-xs transition"
                  >
                    <span>{sol.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

